"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, Download, Video, AlertCircle } from "lucide-react"

type OutputFormat = "mp4" | "webm" | "avi" | "mov"

const OUTPUT_FORMATS: { value: OutputFormat; label: string }[] = [
  { value: "mp4", label: "MP4" },
  { value: "webm", label: "WEBM" },
  { value: "avi", label: "AVI" },
  { value: "mov", label: "MOV" },
]

export function VideoConverter() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("mp4")
  const [isLoadingFFmpeg, setIsLoadingFFmpeg] = useState(false)
  const [isConverting, setIsConverting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [outputUrl, setOutputUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)
  // Store the FFmpeg instance across calls without re-importing on every render
  const ffmpegRef = useRef<import("@ffmpeg/ffmpeg").FFmpeg | null>(null)

  const getFFmpeg = async () => {
    if (ffmpegRef.current) return ffmpegRef.current

    setIsLoadingFFmpeg(true)
    try {
      const { FFmpeg } = await import("@ffmpeg/ffmpeg")
      const { toBlobURL } = await import("@ffmpeg/util")

      const baseURL = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd"
      const ff = new FFmpeg()

      ff.on("progress", ({ progress: p }) => {
        setProgress(Math.round(Math.max(0, Math.min(1, p)) * 100))
      })

      await ff.load({
        coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
        wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
      })

      ffmpegRef.current = ff
      return ff
    } finally {
      setIsLoadingFFmpeg(false)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file.")
      return
    }
    setSelectedFile(file)
    setOutputUrl(null)
    setError(null)
    setProgress(0)
  }

  const getInputExtension = (file: File): string => {
    const name = file.name
    const dot = name.lastIndexOf(".")
    return dot !== -1 ? name.slice(dot + 1).toLowerCase() : "mp4"
  }

  const convert = async () => {
    if (!selectedFile) return

    setError(null)
    setOutputUrl(null)
    setProgress(0)
    setIsConverting(true)

    try {
      const ff = await getFFmpeg()
      const { fetchFile } = await import("@ffmpeg/util")

      const inputExt = getInputExtension(selectedFile)
      const inputName = `input.${inputExt}`
      const outputName = `output.${outputFormat}`

      await ff.writeFile(inputName, await fetchFile(selectedFile))
      await ff.exec(["-i", inputName, outputName])

      const data = await ff.readFile(outputName)
      const mimeMap: Record<OutputFormat, string> = {
        mp4: "video/mp4",
        webm: "video/webm",
        avi: "video/avi",
        mov: "video/quicktime",
      }
      const blob = new Blob([data], { type: mimeMap[outputFormat] })
      setOutputUrl(URL.createObjectURL(blob))

      // Clean up ffmpeg virtual FS
      await ff.deleteFile(inputName)
      await ff.deleteFile(outputName)
    } catch (err) {
      console.error("[VideoConverter] conversion error", err)
      setError(
        err instanceof Error
          ? err.message
          : "Conversion failed. The file may be unsupported or too large.",
      )
    } finally {
      setIsConverting(false)
    }
  }

  const download = () => {
    if (!outputUrl || !selectedFile) return
    const baseName = selectedFile.name.replace(/\.[^.]+$/, "")
    const a = document.createElement("a")
    a.href = outputUrl
    a.download = `${baseName}.${outputFormat}`
    a.click()
  }

  const isBusy = isLoadingFFmpeg || isConverting

  return (
    <div className="space-y-6">
      {/* Upload card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Video className="h-5 w-5" />
            <span>Video Converter</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Convert videos between MP4, WEBM, AVI, and MOV — entirely in your browser
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* File + format row */}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isBusy}
              className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90"
            >
              <Upload className="h-4 w-4 mr-2" />
              Select Video
            </Button>

            <Select
              value={outputFormat}
              onValueChange={(v) => {
                setOutputFormat(v as OutputFormat)
                setOutputUrl(null)
              }}
              disabled={isBusy}
            >
              <SelectTrigger className="w-32 backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="backdrop-blur-md bg-slate-900/90 border-slate-700/50">
                {OUTPUT_FORMATS.map(({ value, label }) => (
                  <SelectItem key={value} value={value} className="text-white">
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          {selectedFile && (
            <p className="text-sm text-slate-300">
              Selected:{" "}
              <span className="font-medium text-white">{selectedFile.name}</span>{" "}
              ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          )}
        </CardContent>
      </Card>

      {/* Convert button + progress */}
      {selectedFile && (
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex justify-center">
              <Button
                onClick={convert}
                disabled={isBusy}
                className="bg-gradient-to-r from-green-400 to-emerald-500 hover:opacity-90 min-w-[180px]"
              >
                {isLoadingFFmpeg ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Loading FFmpeg…
                  </>
                ) : isConverting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Converting… {progress}%
                  </>
                ) : (
                  `Convert to ${outputFormat.toUpperCase()}`
                )}
              </Button>
            </div>

            {/* Progress bar — visible while converting */}
            {isConverting && (
              <div className="space-y-1">
                <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400 text-center">{progress}% complete</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Error message */}
      {error && (
        <Card className="border-red-500/40">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3 text-red-400">
              <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Result card */}
      {outputUrl && (
        <Card>
          <CardHeader>
            <CardTitle className="text-white text-base">Converted Video</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <video
              controls
              src={outputUrl}
              className="w-full max-h-64 rounded-lg border border-slate-700/50 bg-black"
            />
            <div className="flex justify-center">
              <Button
                onClick={download}
                className="bg-gradient-to-r from-purple-400 to-pink-500 hover:opacity-90"
              >
                <Download className="h-4 w-4 mr-2" />
                Download {outputFormat.toUpperCase()}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
