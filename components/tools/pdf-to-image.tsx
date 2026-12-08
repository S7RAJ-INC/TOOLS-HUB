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
  const [progressLabel, setProgressLabel] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile)
      setImages([])
      setProgressLabel("")
    } else {
      toast.error("Please select a valid PDF file")
    }
  }

  const convertPdfToImages = async () => {
    if (!file) return

    setIsConverting(true)
    setImages([])
    setProgressLabel("")

    try {
      // Dynamic import so pdfjs-dist only loads in the browser
      const pdfjsLib = await import("pdfjs-dist")

      // Pin the worker to the exact version we depend on
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"

      const arrayBuffer = await file.arrayBuffer()
      const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      const totalPages = pdfDoc.numPages
      const renderedImages: string[] = []

      for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
        setProgressLabel(`Converting page ${pageNumber} of ${totalPages}…`)

        const page = await pdfDoc.getPage(pageNumber)
        const viewport = page.getViewport({ scale: 1.5 })

        const canvas = document.createElement("canvas")
        canvas.width = viewport.width
        canvas.height = viewport.height

        const ctx = canvas.getContext("2d")
        if (!ctx) throw new Error("Could not get canvas 2D context")

        await page.render({ canvasContext: ctx, viewport }).promise

        renderedImages.push(canvas.toDataURL("image/png"))
      }

      setImages(renderedImages)
      setProgressLabel("")
      toast.success(`PDF converted — ${totalPages} page${totalPages !== 1 ? "s" : ""} ready`)
    } catch (error) {
      console.error(error)
      toast.error("Failed to convert PDF to images")
      setProgressLabel("")
    } finally {
      setIsConverting(false)
    }
  }

  const downloadImage = (dataUrl: string, index: number) => {
    const link = document.createElement("a")
    link.href = dataUrl
    link.download = `page-${index + 1}.png`
    link.click()
  }

  const downloadAll = () => {
    images.forEach((dataUrl, i) => downloadImage(dataUrl, i))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileImage className="h-5 w-5" />
            PDF to Image Converter
          </CardTitle>
          <CardDescription>Convert every page of a PDF into individual PNG images</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="pdf-file">Select PDF File</Label>
            <Input
              id="pdf-file"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="mt-1"
              disabled={isConverting}
            />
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
                {progressLabel || "Converting…"}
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
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Converted Images</CardTitle>
                <CardDescription>{images.length} page{images.length !== 1 ? "s" : ""} converted successfully</CardDescription>
              </div>
              {images.length > 1 && (
                <Button size="sm" variant="outline" onClick={downloadAll}>
                  <Download className="h-4 w-4 mr-2" />
                  Download All
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {images.map((dataUrl, index) => (
                <div key={index} className="space-y-2">
                  <img
                    src={dataUrl}
                    alt={`Page ${index + 1}`}
                    className="w-full rounded-lg border border-slate-700/50 object-contain"
                  />
                  <Button size="sm" onClick={() => downloadImage(dataUrl, index)} className="w-full">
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
