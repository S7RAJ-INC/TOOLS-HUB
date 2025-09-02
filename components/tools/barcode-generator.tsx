"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, BarChart3 } from "lucide-react"
import JsBarcode from "jsbarcode"

export function BarcodeGenerator() {
  const [text, setText] = useState("")
  const [format, setFormat] = useState("CODE128")
  const [barcodeUrl, setBarcodeUrl] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generateBarcode = async () => {
    if (!text.trim() || !canvasRef.current) return
    const canvas = canvasRef.current
    // Map formats to JsBarcode
    const opts: any = {
      format: format,
      displayValue: true,
      fontOptions: "",
      font: "monospace",
      text: text,
      margin: 10,
      width: 2,
      height: 80,
    }
    // EAN/UPC need numeric lengths; user responsibility, we still try:
    try {
      JsBarcode(canvas, text, opts)
      const dataUrl = canvas.toDataURL("image/png")
      setBarcodeUrl(dataUrl)
    } catch (e) {
      console.error("[v0] Barcode generation failed", e)
      setBarcodeUrl(null)
    }
  }

  const downloadBarcode = () => {
    if (barcodeUrl) {
      const a = document.createElement("a")
      a.href = barcodeUrl
      a.download = `barcode-${text}.png`
      a.click()
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Barcode Generator
          </CardTitle>
          <CardDescription>Generate barcodes from text or numbers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Text/Number</label>
              <Input placeholder="Enter text or number" value={text} onChange={(e) => setText(e.target.value)} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Format</label>
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CODE128">CODE128</SelectItem>
                  <SelectItem value="CODE39">CODE39</SelectItem>
                  <SelectItem value="EAN13">EAN13</SelectItem>
                  <SelectItem value="UPC">UPC</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={generateBarcode} disabled={!text.trim()} className="w-full">
            Generate Barcode
          </Button>

          {barcodeUrl && (
            <div className="space-y-4">
              <div className="flex justify-center p-4 bg-gray-50 rounded border">
                <img src={barcodeUrl || "/placeholder.svg"} alt="Generated Barcode" className="max-w-full" />
              </div>

              <Button onClick={downloadBarcode} className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Download Barcode
              </Button>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </CardContent>
      </Card>
    </div>
  )
}
