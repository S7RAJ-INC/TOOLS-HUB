"use client"

import type React from "react"
import { PDFDocument } from "pdf-lib"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Download, FileText, X } from "lucide-react"

export function PdfMerger() {
  const [files, setFiles] = useState<File[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [mergedPdfUrl, setMergedPdfUrl] = useState<string | null>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || [])
    const pdfFiles = selectedFiles.filter((file) => file.type === "application/pdf")
    setFiles((prev) => [...prev, ...pdfFiles])
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const mergePdfs = async () => {
    if (files.length < 2) return
    setIsProcessing(true)
    try {
      const merged = await PDFDocument.create()
      for (const f of files) {
        const bytes = await f.arrayBuffer()
        const src = await PDFDocument.load(bytes)
        const copied = await merged.copyPages(src, src.getPageIndices())
        copied.forEach((p) => merged.addPage(p))
      }
      const out = await merged.save()
      const url = URL.createObjectURL(new Blob([out], { type: "application/pdf" }))
      setMergedPdfUrl(url)
    } catch (error) {
      console.error("Error merging PDFs:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadMerged = () => {
    if (mergedPdfUrl) {
      const a = document.createElement("a")
      a.href = mergedPdfUrl
      a.download = "merged-document.pdf"
      a.click()
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            PDF Merger
          </CardTitle>
          <CardDescription>Combine multiple PDF files into a single document</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-600 mb-2">Click to upload PDF files or drag and drop</p>
            <input type="file" multiple accept=".pdf" onChange={handleFileUpload} className="hidden" id="pdf-upload" />
            <Button asChild variant="outline">
              <label htmlFor="pdf-upload" className="cursor-pointer">
                Select PDF Files
              </label>
            </Button>
          </div>

          {files.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-medium">Selected Files ({files.length})</h3>
              {files.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm truncate">{file.name}</span>
                  <Button size="sm" variant="ghost" onClick={() => removeFile(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <Button onClick={mergePdfs} disabled={files.length < 2 || isProcessing} className="w-full">
            {isProcessing ? "Merging PDFs..." : "Merge PDFs"}
          </Button>

          {mergedPdfUrl && (
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-700 mb-2">PDF merged successfully!</p>
              <Button onClick={downloadMerged} className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Download Merged PDF
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export const PDFMerger = PdfMerger
