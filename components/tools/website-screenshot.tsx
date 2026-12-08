"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Camera, Download, Loader2, FileText, Monitor } from "lucide-react"

export function WebsiteScreenshot() {
  const [url, setUrl] = useState("")
  const [screenshotUrl, setScreenshotUrl] = useState("")
  const [pdfReady, setPdfReady] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState("screenshot")

  const captureScreenshot = () => {
    if (!url) {
      setError("Please enter a valid URL")
      return
    }

    try {
      new URL(url)
    } catch {
      setError("Please enter a valid URL")
      return
    }

    setLoading(true)
    setError("")
    setScreenshotUrl("")

    // thum.io works reliably as an <img src> — pass URL raw, not encoded
    const thumioUrl = `https://image.thum.io/get/width/1280/crop/800/${url}`
    setScreenshotUrl(thumioUrl)
    setLoading(false)
  }

  const generatePDF = () => {
    if (!url) {
      setError("Please enter a valid URL")
      return
    }

    try {
      new URL(url)
    } catch {
      setError("Please enter a valid URL")
      return
    }

    setError("")
    setPdfReady(true)
  }

  const downloadScreenshot = () => {
    if (!screenshotUrl) return
    // thum.io is cross-origin so blob download is blocked; open in a new tab instead
    window.open(screenshotUrl, "_blank")
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-xl bg-slate-900/40 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Camera className="h-5 w-5 text-sky-400" />
            Website Screenshot & PDF Tool
          </CardTitle>
          <CardDescription className="text-slate-400">
            Capture full-page screenshots or generate PDF with pinpoint accuracy
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Website URL</label>
            <Input
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="bg-slate-800/50 border-slate-600 text-white"
            />
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-slate-800/50">
              <TabsTrigger value="screenshot" className="flex items-center gap-2">
                <Monitor className="h-4 w-4" />
                Screenshot
              </TabsTrigger>
              <TabsTrigger value="pdf" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                PDF
              </TabsTrigger>
            </TabsList>

            <TabsContent value="screenshot" className="space-y-4">
              <Button
                onClick={captureScreenshot}
                disabled={loading || !url}
                className="w-full bg-gradient-to-r from-sky-400 to-blue-500 hover:opacity-90"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Capturing Full Page...
                  </>
                ) : (
                  <>
                    <Camera className="h-4 w-4 mr-2" />
                    Capture Full Screenshot
                  </>
                )}
              </Button>

              {screenshotUrl && (
                <div className="space-y-4">
                  <div className="border border-slate-600 rounded-lg overflow-hidden">
                    <img
                      src={screenshotUrl || "/placeholder.svg"}
                      alt="Website Screenshot"
                      className="w-full h-auto"
                      onError={() => setError("Failed to load screenshot")}
                    />
                  </div>
                  <Button
                    onClick={downloadScreenshot}
                    variant="outline"
                    className="w-full border-sky-500/50 text-sky-400 hover:bg-sky-500/10 bg-transparent"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Screenshot
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="pdf" className="space-y-4">
              <Button
                onClick={generatePDF}
                disabled={loading || !url}
                className="w-full bg-gradient-to-r from-purple-400 to-pink-500 hover:opacity-90"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Full Page PDF
                  </>
                )}
              </Button>

              {pdfReady && (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-800/30 rounded-lg border border-slate-600">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-purple-400" />
                      <div>
                        <p className="text-white font-medium">How to save as PDF</p>
                        <p className="text-slate-400 text-sm">
                          Open the page in a new tab, then press{" "}
                          <kbd className="px-1.5 py-0.5 bg-slate-700 rounded text-xs text-slate-200">Ctrl+P</kbd>{" "}
                          (or{" "}
                          <kbd className="px-1.5 py-0.5 bg-slate-700 rounded text-xs text-slate-200">⌘+P</kbd>{" "}
                          on Mac) and choose <span className="text-slate-200">"Save as PDF"</span> in your browser's print dialog.
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => window.open(url, "_blank")}
                    variant="outline"
                    className="w-full border-purple-500/50 text-purple-400 hover:bg-purple-500/10 bg-transparent"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Open Page in New Tab
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>

          {error && <p className="text-red-400 text-sm">{error}</p>}
        </CardContent>
      </Card>
    </div>
  )
}
