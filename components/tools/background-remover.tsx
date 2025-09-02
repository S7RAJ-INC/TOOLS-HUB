"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Download, Scissors } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function BackgroundRemover() {
  const [originalImage, setOriginalImage] = useState<string | null>(null)
  const [processedImage, setProcessedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [targetColor, setTargetColor] = useState<{ r: number; g: number; b: number }>({ r: 255, g: 255, b: 255 })
  const [tolerance, setTolerance] = useState(40)
  const canvasRef = useState<HTMLCanvasElement | null>(null)[0] // noop to avoid TS complaining in skipped code

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setOriginalImage(e.target?.result as string)
        setProcessedImage(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const onColorChange = (hex: string) => {
    const clean = hex.replace("#", "")
    const r = Number.parseInt(clean.substring(0, 2), 16)
    const g = Number.parseInt(clean.substring(2, 4), 16)
    const b = Number.parseInt(clean.substring(4, 6), 16)
    setTargetColor({ r, g, b })
  }

  const removeBackground = async () => {
    if (!originalImage) return
    setIsProcessing(true)
    try {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        const canvas = document.createElement("canvas")
        const ctx = canvas.getContext("2d", { willReadFrequently: true })
        if (!ctx) return
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        ctx.drawImage(img, 0, 0)
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const data = imageData.data
        const tol = tolerance
        for (let i = 0; i < data.length; i += 4) {
          const dr = data[i] - targetColor.r
          const dg = data[i + 1] - targetColor.g
          const db = data[i + 2] - targetColor.b
          const dist = Math.sqrt(dr * dr + dg * dg + db * db)
          if (dist <= tol) {
            data[i + 3] = 0 // transparent
          }
        }
        ctx.putImageData(imageData, 0, 0)
        const out = canvas.toDataURL("image/png")
        setProcessedImage(out)
      }
      img.src = originalImage
    } catch (error) {
      console.error("Error removing background:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadImage = () => {
    if (processedImage) {
      const a = document.createElement("a")
      a.href = processedImage
      a.download = "background-removed.png"
      a.click()
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scissors className="h-5 w-5" />
            Background Remover
          </CardTitle>
          <CardDescription>Remove backgrounds from images automatically using AI</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-600 mb-2">Upload an image to remove its background</p>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
            <Button asChild variant="outline">
              <label htmlFor="image-upload" className="cursor-pointer">
                Select Image
              </label>
            </Button>
          </div>

          {originalImage && (
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium mb-2">Original</h3>
                <img
                  src={originalImage || "/placeholder.svg"}
                  alt="Original"
                  className="w-full h-48 object-cover rounded border"
                />
              </div>

              {processedImage && (
                <div>
                  <h3 className="font-medium mb-2">Background Removed</h3>
                  <img
                    src={processedImage || "/placeholder.svg"}
                    alt="Processed"
                    className="w-full h-48 object-cover rounded border bg-gray-100"
                  />
                </div>
              )}
            </div>
          )}

          {originalImage && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Background Color</Label>
                <Input
                  type="color"
                  defaultValue="#ffffff"
                  onChange={(e) => onColorChange(e.target.value)}
                  aria-label="Pick background color"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Tolerance ({tolerance})</Label>
                <input
                  type="range"
                  min={0}
                  max={150}
                  value={tolerance}
                  onChange={(e) => setTolerance(Number.parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {originalImage && (
            <Button onClick={removeBackground} disabled={isProcessing} className="w-full">
              {isProcessing ? "Removing Background..." : "Remove Background"}
            </Button>
          )}

          {processedImage && (
            <Button onClick={downloadImage} className="w-full bg-transparent" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download Image
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
