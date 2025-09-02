"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { useToast } from "@/hooks/use-toast"
import { Upload, Download, FileArchiveIcon as Compress } from "lucide-react"

export function ImageCompressor() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [quality, setQuality] = useState([80])
  const [compressedImage, setCompressedImage] = useState<string | null>(null)
  const [originalSize, setOriginalSize] = useState<number>(0)
  const [compressedSize, setCompressedSize] = useState<number>(0)
  const [isCompressing, setIsCompressing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file)
      setOriginalSize(file.size)
      setCompressedImage(null)
    } else {
      toast({
        title: "Invalid File",
        description: "Please select a valid image file.",
        variant: "destructive",
      })
    }
  }

  const compressImage = async () => {
    if (!selectedFile) return

    setIsCompressing(true)

    try {
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      const img = new Image()

      img.onload = () => {
        canvas.width = img.width
        canvas.height = img.height
        ctx?.drawImage(img, 0, 0)

        const compressedDataUrl = canvas.toDataURL("image/jpeg", quality[0] / 100)
        setCompressedImage(compressedDataUrl)

        // Calculate compressed size
        const base64Length = compressedDataUrl.length - "data:image/jpeg;base64,".length
        const sizeInBytes = (base64Length * 3) / 4
        setCompressedSize(sizeInBytes)

        setIsCompressing(false)

        toast({
          title: "Success!",
          description: `Image compressed to ${quality[0]}% quality.`,
        })
      }

      img.onerror = () => {
        setIsCompressing(false)
        toast({
          title: "Error",
          description: "Failed to load the image.",
          variant: "destructive",
        })
      }

      img.src = URL.createObjectURL(selectedFile)
    } catch (error) {
      setIsCompressing(false)
      toast({
        title: "Error",
        description: "Failed to compress the image.",
        variant: "destructive",
      })
    }
  }

  const downloadImage = () => {
    if (!compressedImage) return

    const link = document.createElement("a")
    link.download = `compressed-image.jpg`
    link.href = compressedImage
    link.click()
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Compress className="h-5 w-5" />
            <span>Upload Image</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Compress your images to reduce file size while maintaining quality
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90"
            >
              <Upload className="h-4 w-4 mr-2" />
              Select Image
            </Button>
          </div>

          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

          {selectedFile && (
            <div className="text-sm text-slate-300">
              Selected: {selectedFile.name} ({formatFileSize(originalSize)})
            </div>
          )}

          {selectedFile && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Quality: {quality[0]}%</label>
              <Slider value={quality} onValueChange={setQuality} max={100} min={10} step={5} className="w-full" />
            </div>
          )}
        </CardContent>
      </Card>

      {selectedFile && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardContent className="pt-6">
            <div className="flex justify-center">
              <Button
                onClick={compressImage}
                disabled={isCompressing}
                className="bg-gradient-to-r from-green-400 to-emerald-500 hover:opacity-90"
              >
                {isCompressing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Compressing...
                  </>
                ) : (
                  `Compress Image`
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {compressedImage && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Compressed Image</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
              <div>Original Size: {formatFileSize(originalSize)}</div>
              <div>Compressed Size: {formatFileSize(compressedSize)}</div>
              <div className="col-span-2">
                Reduction: {(((originalSize - compressedSize) / originalSize) * 100).toFixed(1)}%
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src={compressedImage || "/placeholder.svg"}
                alt="Compressed"
                className="max-w-full max-h-64 object-contain rounded-lg border border-slate-700/50"
              />
            </div>
            <div className="flex justify-center">
              <Button onClick={downloadImage} className="bg-gradient-to-r from-purple-400 to-pink-500 hover:opacity-90">
                <Download className="h-4 w-4 mr-2" />
                Download Compressed
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
