"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Upload, Download, ImageIcon } from "lucide-react"

export function ImageConverter() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [outputFormat, setOutputFormat] = useState<string>("jpeg")
  const [convertedImage, setConvertedImage] = useState<string | null>(null)
  const [isConverting, setIsConverting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file)
      setConvertedImage(null)
    } else {
      toast({
        title: "Invalid File",
        description: "Please select a valid image file.",
        variant: "destructive",
      })
    }
  }

  const convertImage = async () => {
    if (!selectedFile) return

    setIsConverting(true)

    try {
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      const img = new Image()

      img.onload = () => {
        canvas.width = img.width
        canvas.height = img.height
        ctx?.drawImage(img, 0, 0)

        const quality = outputFormat === "jpeg" ? 0.9 : undefined
        const convertedDataUrl = canvas.toDataURL(`image/${outputFormat}`, quality)
        setConvertedImage(convertedDataUrl)
        setIsConverting(false)

        toast({
          title: "Success!",
          description: `Image converted to ${outputFormat.toUpperCase()} format.`,
        })
      }

      img.onerror = () => {
        setIsConverting(false)
        toast({
          title: "Error",
          description: "Failed to load the image.",
          variant: "destructive",
        })
      }

      img.src = URL.createObjectURL(selectedFile)
    } catch (error) {
      setIsConverting(false)
      toast({
        title: "Error",
        description: "Failed to convert the image.",
        variant: "destructive",
      })
    }
  }

  const downloadImage = () => {
    if (!convertedImage) return

    const link = document.createElement("a")
    link.download = `converted-image.${outputFormat}`
    link.href = convertedImage
    link.click()
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <ImageIcon className="h-5 w-5" />
            <span>Upload Image</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Select an image file to convert between PNG, JPG, and WEBP formats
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
            <Select value={outputFormat} onValueChange={setOutputFormat}>
              <SelectTrigger className="w-32 backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="backdrop-blur-md bg-slate-900/90 border-slate-700/50">
                <SelectItem value="jpeg" className="text-white">
                  JPEG
                </SelectItem>
                <SelectItem value="png" className="text-white">
                  PNG
                </SelectItem>
                <SelectItem value="webp" className="text-white">
                  WEBP
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

          {selectedFile && (
            <div className="text-sm text-slate-300">
              Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
            </div>
          )}
        </CardContent>
      </Card>

      {selectedFile && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardContent className="pt-6">
            <div className="flex justify-center">
              <Button
                onClick={convertImage}
                disabled={isConverting}
                className="bg-gradient-to-r from-green-400 to-emerald-500 hover:opacity-90"
              >
                {isConverting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Converting...
                  </>
                ) : (
                  `Convert to ${outputFormat.toUpperCase()}`
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {convertedImage && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Converted Image</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <img
                src={convertedImage || "/placeholder.svg"}
                alt="Converted"
                className="max-w-full max-h-64 object-contain rounded-lg border border-slate-700/50"
              />
            </div>
            <div className="flex justify-center">
              <Button onClick={downloadImage} className="bg-gradient-to-r from-purple-400 to-pink-500 hover:opacity-90">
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
