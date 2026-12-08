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

  const removeBackground = () => {
    if (!originalImage) return
    setIsProcessing(true)

    const img = new Image()
    img.crossOrigin = "anonymous"

    img.onload = () => {
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d", { willReadFrequently: true })
      if (!ctx) {
        setIsProcessing(false)
        return
      }

      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      ctx.drawImage(img, 0, 0)

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data
      const width = canvas.width
      const height = canvas.height
      const tol = tolerance

      // Helper: check if pixel at index matches target color within tolerance
      const matches = (idx: number) => {
        const dr = data[idx] - targetColor.r
        const dg = data[idx + 1] - targetColor.g
        const db = data[idx + 2] - targetColor.b
        return Math.sqrt(dr * dr + dg * dg + db * db) <= tol
      }

      // Flood-fill from all four edges using a queue (BFS)
      // Only pixels reachable from the border that match the color are removed.
      // This prevents removing matching colors inside the subject.
      const visited = new Uint8Array(width * height)
      const queue: number[] = []

      const enqueue = (x: number, y: number) => {
        const idx = y * width + x
        if (visited[idx]) return
        const pixelIdx = idx * 4
        if (matches(pixelIdx)) {
          visited[idx] = 1
          queue.push(x, y)
        }
      }

      // Seed from all border pixels
      for (let x = 0; x < width; x++) {
        enqueue(x, 0)
        enqueue(x, height - 1)
      }
      for (let y = 0; y < height; y++) {
        enqueue(0, y)
        enqueue(width - 1, y)
      }

      // BFS
      let qi = 0
      while (qi < queue.length) {
        const x = queue[qi++]
        const y = queue[qi++]
        // Make transparent
        const pixelIdx = (y * width + x) * 4
        data[pixelIdx + 3] = 0

        // Check 4 neighbors
        const neighbors = [
          [x - 1, y], [x + 1, y],
          [x, y - 1], [x, y + 1],
        ]
        for (const [nx, ny] of neighbors) {
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            enqueue(nx, ny)
          }
        }
      }

      // Optional: feather edges — partially transparent pixels near the boundary
      // that are close to the target color get softened
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const idx = (y * width + x) * 4
          if (data[idx + 3] === 255) {
            // Check if any of the 8 surrounding pixels are transparent
            let hasTransparentNeighbor = false
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue
                const nIdx = ((y + dy) * width + (x + dx)) * 4
                if (data[nIdx + 3] === 0) {
                  hasTransparentNeighbor = true
                  break
                }
              }
              if (hasTransparentNeighbor) break
            }
            // Soften edge pixels that are near-match
            if (hasTransparentNeighbor) {
              const dr = data[idx] - targetColor.r
              const dg = data[idx + 1] - targetColor.g
              const db = data[idx + 2] - targetColor.b
              const dist = Math.sqrt(dr * dr + dg * dg + db * db)
              const softTol = tol * 1.5
              if (dist <= softTol) {
                // Fade based on distance from tolerance boundary
                data[idx + 3] = Math.round((dist / softTol) * 255)
              }
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0)
      const out = canvas.toDataURL("image/png")
      setProcessedImage(out)
      setIsProcessing(false)
    }

    img.onerror = () => {
      setIsProcessing(false)
      console.error("Failed to load image")
    }

    img.src = originalImage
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
          <CardDescription>
            Remove solid-color backgrounds from images. Works best on images with a clear, uniform background color.
          </CardDescription>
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
                  src={originalImage}
                  alt="Original"
                  className="w-full h-48 object-contain rounded border"
                />
              </div>
              {processedImage && (
                <div>
                  <h3 className="font-medium mb-2">Background Removed</h3>
                  <img
                    src={processedImage}
                    alt="Processed"
                    className="w-full h-48 object-contain rounded border"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Crect width='8' height='8' fill='%23ccc'/%3E%3Crect x='8' y='8' width='8' height='8' fill='%23ccc'/%3E%3Crect x='8' width='8' height='8' fill='%23eee'/%3E%3Crect y='8' width='8' height='8' fill='%23eee'/%3E%3C/svg%3E\")", backgroundSize: "16px 16px" }}
                  />
                </div>
              )}
            </div>
          )}

          {originalImage && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Background Color to Remove</Label>
                <Input
                  type="color"
                  defaultValue="#ffffff"
                  onChange={(e) => onColorChange(e.target.value)}
                  aria-label="Pick background color"
                />
                <p className="text-xs text-gray-500">Pick the color of the background</p>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Tolerance ({tolerance}) — higher = removes more shades</Label>
                <input
                  type="range"
                  min={0}
                  max={150}
                  value={tolerance}
                  onChange={(e) => setTolerance(Number.parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Strict (0)</span>
                  <span>Loose (150)</span>
                </div>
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
              Download PNG (Transparent)
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
