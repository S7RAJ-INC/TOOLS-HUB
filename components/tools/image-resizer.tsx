"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Upload, Download, Maximize2 } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ImageResizer() {
  const [originalImage, setOriginalImage] = useState<string | null>(null)
  const [resizedImage, setResizedImage] = useState<string | null>(null)
  const [width, setWidth] = useState("")
  const [height, setHeight] = useState("")
  const [maintainAspect, setMaintainAspect] = useState(true)
  const [imgNatural, setImgNatural] = useState<{ w: number; h: number } | null>(null)
  const [format, setFormat] = useState<"image/png" | "image/jpeg" | "image/webp">("image/png")
  const [quality, setQuality] = useState(0.92)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setOriginalImage(e.target?.result as string)
        setResizedImage(null)
        const im = new Image()
        im.crossOrigin = "anonymous"
        im.onload = () => {
          setImgNatural({ w: im.naturalWidth, h: im.naturalHeight })
          if (maintainAspect && width && !height) {
            const w = Number.parseInt(width)
            if (w && im.naturalWidth) setHeight(String(Math.round((im.naturalHeight / im.naturalWidth) * w)))
          }
        }
        im.src = e.target?.result as string
      }
      reader.readAsDataURL(file)
    }
  }

  const onWidthChange = (val: string) => {
    setWidth(val)
    if (maintainAspect && imgNatural && val) {
      const w = Number.parseInt(val)
      if (w) setHeight(String(Math.round((imgNatural.h / imgNatural.w) * w)))
    }
  }
  const onHeightChange = (val: string) => {
    setHeight(val)
    if (maintainAspect && imgNatural && val) {
      const h = Number.parseInt(val)
      if (h) setWidth(String(Math.round((imgNatural.w / imgNatural.h) * h)))
    }
  }

  const resizeImage = () => {
    if (!originalImage || !width || !height || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    const img = new Image()
    img.crossOrigin = "anonymous"

    img.onload = () => {
      const newWidth = Number.parseInt(width)
      const newHeight = Number.parseInt(height)
      canvas.width = newWidth
      canvas.height = newHeight
      if (ctx) {
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = "high"
        ctx.drawImage(img, 0, 0, newWidth, newHeight)
      }
      const mime = format
      const dataUrl = canvas.toDataURL(mime, mime === "image/png" ? undefined : quality)
      setResizedImage(dataUrl)
    }
    img.src = originalImage
  }

  const downloadImage = () => {
    if (resizedImage) {
      const a = document.createElement("a")
      a.href = resizedImage
      a.download = "resized-image.png"
      a.click()
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Maximize2 className="h-5 w-5" />
            Image Resizer
          </CardTitle>
          <CardDescription>Resize images to custom dimensions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-600 mb-2">Upload an image to resize</p>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
            <Button asChild variant="outline">
              <label htmlFor="image-upload" className="cursor-pointer">
                Select Image
              </label>
            </Button>
          </div>

          {originalImage && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Width (px)</label>
                  <Input
                    type="number"
                    placeholder="800"
                    value={width}
                    onChange={(e) => onWidthChange(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Height (px)</label>
                  <Input
                    type="number"
                    placeholder="600"
                    value={height}
                    onChange={(e) => onHeightChange(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={maintainAspect}
                    onChange={(e) => setMaintainAspect(e.target.checked)}
                  />
                  Maintain aspect ratio
                </label>
                <div className="space-y-1">
                  <Label>Format</Label>
                  <Select value={format} onValueChange={(v) => setFormat(v as any)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="image/png">PNG</SelectItem>
                      <SelectItem value="image/jpeg">JPEG</SelectItem>
                      <SelectItem value="image/webp">WEBP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label>Quality ({Math.round(quality * 100)}%)</Label>
                  <input
                    type="range"
                    min={50}
                    max={100}
                    value={Math.round(quality * 100)}
                    onChange={(e) => setQuality(Number(e.target.value) / 100)}
                  />
                </div>
              </div>

              <Button onClick={resizeImage} disabled={!width || !height} className="w-full">
                Resize Image
              </Button>

              {resizedImage && (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-medium mb-2">Original</h3>
                      <img
                        src={originalImage || "/placeholder.svg"}
                        alt="Original"
                        className="w-full h-48 object-cover rounded border"
                      />
                    </div>
                    <div>
                      <h3 className="font-medium mb-2">Resized</h3>
                      <img
                        src={resizedImage || "/placeholder.svg"}
                        alt="Resized"
                        className="w-full h-48 object-cover rounded border"
                      />
                    </div>
                  </div>

                  <Button onClick={downloadImage} className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Resized Image
                  </Button>
                </div>
              )}
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </CardContent>
      </Card>
    </div>
  )
}
