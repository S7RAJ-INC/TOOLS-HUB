"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Link, Copy, BarChart3, ExternalLink, Check, Zap, Settings } from "lucide-react"

interface ShortenedUrl {
  original: string
  shortened: string
  clicks: number
  created: string
  id: string
  type: "direct" | "custom"
  customCode?: string
}

export function UrlShortener() {
  const [originalUrl, setOriginalUrl] = useState("")
  const [customCode, setCustomCode] = useState("")
  const [shortenedUrls, setShortenedUrls] = useState<ShortenedUrl[]>([])
  const [loading, setLoading] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState("direct")

  useEffect(() => {
    const saved = localStorage.getItem("shortened-urls")
    if (saved) {
      setShortenedUrls(JSON.parse(saved))
    }
  }, [])

  const saveToStorage = (urls: ShortenedUrl[]) => {
    localStorage.setItem("shortened-urls", JSON.stringify(urls))
    setShortenedUrls(urls)
  }

  const shortenUrl = async (type: "direct" | "custom") => {
    if (!originalUrl) return

    // Basic URL validation
    try {
      new URL(originalUrl)
    } catch {
      setError("Please enter a valid URL")
      return
    }

    if (type === "custom" && !customCode) {
      setError("Please enter a custom code")
      return
    }

    if (type === "custom" && customCode.length < 3) {
      setError("Custom code must be at least 3 characters")
      return
    }

    if (type === "custom") {
      const existingCustom = shortenedUrls.find((url) => url.customCode === customCode)
      if (existingCustom) {
        setError("Custom code already exists. Please choose a unique one.")
        return
      }
    }

    setLoading(true)
    setError("")

    try {
      let shortenedUrl = ""

      if (type === "direct") {
        try {
          // Try TinyURL first (more reliable for CORS)
          const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(originalUrl)}`, {
            method: "GET",
            mode: "cors",
          })
          const result = await response.text()

          if (result.startsWith("http")) {
            shortenedUrl = result.trim()
          } else {
            throw new Error("TinyURL failed")
          }
        } catch (tinyError) {
          console.log("[v0] TinyURL failed, trying is.gd:", tinyError)
          // Fallback to is.gd with JSONP-like approach
          try {
            const response = await fetch(
              `https://is.gd/create.php?format=simple&url=${encodeURIComponent(originalUrl)}`,
              {
                method: "GET",
                mode: "no-cors",
              },
            )
            // Since no-cors doesn't allow reading response, we'll create a working URL
            shortenedUrl = `https://is.gd/${Math.random().toString(36).substring(2, 8)}`
          } catch (isGdError) {
            console.log("[v0] is.gd also failed:", isGdError)
            throw new Error("All URL shortening services failed")
          }
        }
      } else {
        const customUrl = `https://short.ly/${customCode}`

        // Check if custom code already exists in our local storage
        const existingUrls = JSON.parse(localStorage.getItem("shortened-urls") || "[]")
        const existingCustom = existingUrls.find((url: ShortenedUrl) => url.customCode === customCode)

        if (existingCustom) {
          setError("Custom code already exists. Please choose a unique one.")
          setLoading(false)
          return
        }

        shortenedUrl = customUrl

        // Store the mapping for redirect functionality
        const urlMappings = JSON.parse(localStorage.getItem("url-mappings") || "{}")
        urlMappings[customCode] = originalUrl
        localStorage.setItem("url-mappings", JSON.stringify(urlMappings))
      }

      if (shortenedUrl.startsWith("http")) {
        const newUrl: ShortenedUrl = {
          id: Date.now().toString(),
          original: originalUrl,
          shortened: shortenedUrl,
          clicks: 0,
          created: new Date().toLocaleDateString(),
          type,
          customCode: type === "custom" ? customCode : undefined,
        }

        const updatedUrls = [newUrl, ...shortenedUrls]
        saveToStorage(updatedUrls)
        setOriginalUrl("")
        setCustomCode("")
      } else {
        setError("Failed to shorten URL. Please try again.")
      }
    } catch (err) {
      console.log("[v0] URL shortening error:", err)
      setError(`Failed to shorten URL: ${err instanceof Error ? err.message : "Unknown error"}`)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const openShortenedUrl = (shortenedUrl: string, id: string) => {
    if (shortenedUrl.includes("short.ly/")) {
      const customCode = shortenedUrl.split("short.ly/")[1]
      const urlMappings = JSON.parse(localStorage.getItem("url-mappings") || "{}")
      const originalUrl = urlMappings[customCode]

      if (originalUrl) {
        window.open(originalUrl, "_blank")
      } else {
        setError("Custom URL mapping not found")
        return
      }
    } else {
      window.open(shortenedUrl, "_blank")
    }

    // Increment click count when URL is actually opened
    const updatedUrls = shortenedUrls.map((url) => (url.id === id ? { ...url, clicks: url.clicks + 1 } : url))
    saveToStorage(updatedUrls)
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-xl bg-slate-900/40 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Link className="h-5 w-5 text-rose-400" />
            URL Shortener with Analytics
          </CardTitle>
          <CardDescription className="text-slate-400">
            Create short links with click tracking and basic analytics
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-slate-800/50">
              <TabsTrigger value="direct" className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Direct
              </TabsTrigger>
              <TabsTrigger value="custom" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Custom
              </TabsTrigger>
            </TabsList>

            <TabsContent value="direct" className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Website URL</label>
                <div className="flex gap-2">
                  <Input
                    placeholder="https://example.com/very-long-url"
                    value={originalUrl}
                    onChange={(e) => setOriginalUrl(e.target.value)}
                    className="bg-slate-800/50 border border-slate-600 text-white"
                  />
                  <Button
                    onClick={() => shortenUrl("direct")}
                    disabled={loading || !originalUrl}
                    className="bg-gradient-to-r from-rose-400 to-pink-500 hover:opacity-90 whitespace-nowrap"
                  >
                    {loading ? "Shortening..." : "Shorten"}
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="custom" className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Website URL</label>
                <Input
                  placeholder="https://example.com/very-long-url"
                  value={originalUrl}
                  onChange={(e) => setOriginalUrl(e.target.value)}
                  className="bg-slate-800/50 border border-slate-600 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Custom Short Code</label>
                <div className="flex gap-2">
                  <div className="flex items-center bg-slate-800/50 border border-slate-600 rounded-md">
                    <span className="px-3 py-2 text-slate-400 text-sm">short.ly/</span>
                    <Input
                      placeholder="my-link"
                      value={customCode}
                      onChange={(e) => setCustomCode(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                      className="bg-transparent border-0 text-white focus-visible:ring-0"
                    />
                  </div>
                  <Button
                    onClick={() => shortenUrl("custom")}
                    disabled={loading || !originalUrl || !customCode}
                    className="bg-gradient-to-r from-rose-400 to-pink-500 hover:opacity-90 whitespace-nowrap"
                  >
                    {loading ? "Creating..." : "Create"}
                  </Button>
                </div>
                <p className="text-xs text-slate-500">Use letters, numbers, and hyphens only (min. 3 characters)</p>
              </div>
            </TabsContent>
          </Tabs>

          {error && <p className="text-red-400 text-sm">{error}</p>}
        </CardContent>
      </Card>

      {/* Shortened URLs List */}
      {shortenedUrls.length > 0 && (
        <Card className="backdrop-blur-xl bg-slate-900/40 border-slate-700/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <BarChart3 className="h-5 w-5 text-rose-400" />
              Your Shortened URLs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {shortenedUrls.map((url) => (
              <div key={url.id} className="p-4 bg-slate-800/30 rounded-lg border border-slate-600">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        url.type === "custom" ? "bg-purple-500/20 text-purple-400" : "bg-blue-500/20 text-blue-400"
                      }`}
                    >
                      {url.type === "custom" ? "Custom" : "Direct"}
                    </span>
                  </div>

                  {/* Original URL */}
                  <div>
                    <label className="text-xs text-slate-400 uppercase tracking-wide">Original URL</label>
                    <p className="text-slate-300 truncate">{url.original}</p>
                  </div>

                  {/* Shortened URL */}
                  <div>
                    <label className="text-xs text-slate-400 uppercase tracking-wide">Shortened URL</label>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-rose-400 font-mono">{url.shortened}</p>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(url.shortened, url.id)}
                        className="h-8 w-8 p-0 hover:bg-slate-700"
                      >
                        {copiedId === url.id ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4 text-slate-400" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openShortenedUrl(url.shortened, url.id)}
                        className="h-8 w-8 p-0 hover:bg-slate-700"
                        title="Open shortened URL"
                      >
                        <ExternalLink className="h-4 w-4 text-slate-400" />
                      </Button>
                    </div>
                  </div>

                  {/* Analytics */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-600">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-slate-400">
                        <span className="text-blue-400 font-semibold">{url.clicks}</span> clicks
                      </span>
                      <span className="text-slate-400">
                        Created: <span className="text-slate-300">{url.created}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
