"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Palette, Copy } from "lucide-react"

export function ColorPicker() {
  const [color, setColor] = useState("#3b82f6")
  const [formats, setFormats] = useState({
    hex: "#3b82f6",
    rgb: "rgb(59, 130, 246)",
    hsl: "hsl(217, 91%, 60%)",
  })
  const { toast } = useToast()

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: Number.parseInt(result[1], 16),
          g: Number.parseInt(result[2], 16),
          b: Number.parseInt(result[3], 16),
        }
      : null
  }

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255
    g /= 255
    b /= 255
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h = 0
    let s = 0
    const l = (max + min) / 2

    if (max === min) {
      h = s = 0
    } else {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0)
          break
        case g:
          h = (b - r) / d + 2
          break
        case b:
          h = (r - g) / d + 4
          break
      }
      h /= 6
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    }
  }

  const updateFormats = (hexColor: string) => {
    const rgb = hexToRgb(hexColor)
    if (rgb) {
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b)
      setFormats({
        hex: hexColor,
        rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
        hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
      })
    }
  }

  const handleColorChange = (newColor: string) => {
    setColor(newColor)
    updateFormats(newColor)
  }

  const copyToClipboard = async (text: string, format: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "Copied!",
        description: `${format} color value copied to clipboard.`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Palette className="h-5 w-5" />
            <span>Color Picker</span>
          </CardTitle>
          <CardDescription className="text-slate-400">Pick colors and get values in different formats</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-center">
            <div className="w-32 h-32 rounded-lg border-4 border-white shadow-lg" style={{ backgroundColor: color }} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Color</label>
            <input
              type="color"
              value={color}
              onChange={(e) => handleColorChange(e.target.value)}
              className="w-full h-12 rounded-lg border border-slate-700 bg-transparent cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Hex Value</label>
            <Input
              value={color}
              onChange={(e) => handleColorChange(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white font-mono"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Color Formats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/30 border border-slate-700/50">
                <div>
                  <div className="text-sm text-slate-400">HEX</div>
                  <div className="font-mono text-white">{formats.hex}</div>
                </div>
                <Button
                  onClick={() => copyToClipboard(formats.hex, "HEX")}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:text-white"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/30 border border-slate-700/50">
                <div>
                  <div className="text-sm text-slate-400">RGB</div>
                  <div className="font-mono text-white">{formats.rgb}</div>
                </div>
                <Button
                  onClick={() => copyToClipboard(formats.rgb, "RGB")}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:text-white"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/30 border border-slate-700/50">
                <div>
                  <div className="text-sm text-slate-400">HSL</div>
                  <div className="font-mono text-white">{formats.hsl}</div>
                </div>
                <Button
                  onClick={() => copyToClipboard(formats.hsl, "HSL")}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:text-white"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
