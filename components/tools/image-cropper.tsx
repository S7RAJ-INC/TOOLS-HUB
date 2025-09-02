"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Upload, Download, Crop } from "lucide-react"

export function ImageCropper() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [croppedImage, setCroppedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { toast } = useToast()

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setImageUrl(url)
      setCroppedImage(null)
    } else {
      toast({
        title: "Invalid File",
        description: "Please select a valid image file.",
        variant: "destructive",
      })
    }
  }

  const cropImage = () => {
    if (!imageUrl || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    const img = new Image()

    img.onload = () => {
      // Simple center crop to square
      const size = Math.min(img.width, img.height)
      const x = (img.width - size) / 2
      const y = (img.height - size) / 2

      canvas.width = size
      canvas.height = size
      ctx?.drawImage(img, x, y, size, size, 0, 0, size, size)

      const croppedDataUrl = canvas.toDataURL("image/png")
      setCroppedImage(croppedDataUrl)

      toast({
        title: "Success!",
        description: "Image cropped successfully.",
      })
    }

    img.src = imageUrl
  }

  const downloadImage = () => {
    if (!croppedImage) return

    const link = document.createElement("a")
    link.download = "cropped-image.png"
    link.href = croppedImage
    link.click()
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Crop className="h-5 w-5" />
            <span>Image Cropper</span>
          </CardTitle>
          <CardDescription className="text-slate-400">Crop your images to square format</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={() => fileInputRef.current?.click()}
            className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90"
          >
            <Upload className="h-4 w-4 mr-2" />
            Select Image
          </Button>

          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

          {selectedFile && <div className="text-sm text-slate-300">Selected: {selectedFile.name}</div>}
        </CardContent>
      </Card>

      {imageUrl && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Original Image</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <img
                src={imageUrl || "/placeholder.svg"}
                alt="Original"
                className="max-w-full max-h-64 object-contain rounded-lg border border-slate-700/50"
              />
            </div>
            <div className="flex justify-center">
              <Button onClick={cropImage} className="bg-gradient-to-r from-green-400 to-emerald-500 hover:opacity-90">
                <Crop className="h-4 w-4 mr-2" />
                Crop to Square
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {croppedImage && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Cropped Image</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <img
                src={croppedImage || "/placeholder.svg"}
                alt="Cropped"
                className="max-w-full max-h-64 object-contain rounded-lg border border-slate-700/50"
              />
            </div>
            <div className="flex justify-center">
              <Button onClick={downloadImage} className="bg-gradient-to-r from-purple-400 to-pink-500 hover:opacity-90">
                <Download className="h-4 w-4 mr-2" />
                Download Cropped
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
