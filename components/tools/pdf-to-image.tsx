"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, Download, FileImage, Loader2 } from "lucide-react"
import { toast } from "sonner"

export function PdfToImageTool() {
  const [file, setFile] = useState<File | null>(null)
  const [images, setImages] = useState<string[]>([])
  const [isConverting, setIsConverting] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile)
      setImages([])
    } else {
      toast.error("Please select a valid PDF file")
    }
  }

  const convertPdfToImages = async () => {
    if (!file) return

    setIsConverting(true)
    try {
      // Simulate PDF to image conversion
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Generate placeholder images for demo
      const mockImages = Array.from(
        { length: 3 },
        (_, i) => `/placeholder.svg?height=400&width=300&query=PDF page ${i + 1} converted to image`,
      )

      setImages(mockImages)
      toast.success("PDF converted to images successfully!")
    } catch (error) {
      toast.error("Failed to convert PDF to images")
    } finally {
      setIsConverting(false)
    }
  }

  const downloadImage = (imageUrl: string, index: number) => {
    const link = document.createElement("a")
    link.href = imageUrl
    link.download = `page-${index + 1}.png`
    link.click()
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileImage className="h-5 w-5" />
            PDF to Image Converter
          </CardTitle>
          <CardDescription>Convert PDF pages to individual image files</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="pdf-file">Select PDF File</Label>
            <Input id="pdf-file" type="file" accept=".pdf" onChange={handleFileChange} className="mt-1" />
          </div>

          {file && (
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            </div>
          )}

          <Button onClick={convertPdfToImages} disabled={!file || isConverting} className="w-full">
            {isConverting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Converting...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Convert to Images
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {images.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Converted Images</CardTitle>
            <CardDescription>{images.length} pages converted successfully</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {images.map((imageUrl, index) => (
                <div key={index} className="space-y-2">
                  <img
                    src={imageUrl || "/placeholder.svg"}
                    alt={`Page ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg border"
                  />
                  <Button size="sm" onClick={() => downloadImage(imageUrl, index)} className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Page {index + 1}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
