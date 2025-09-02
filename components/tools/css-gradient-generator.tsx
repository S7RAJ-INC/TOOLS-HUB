"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Copy, Palette, Plus, X } from "lucide-react"

interface ColorStop {
  color: string
  position: number
}

export function CssGradientGenerator() {
  const [gradientType, setGradientType] = useState("linear")
  const [direction, setDirection] = useState("to right")
  const [angle, setAngle] = useState([90])
  const [colorStops, setColorStops] = useState<ColorStop[]>([
    { color: "#ff0000", position: 0 },
    { color: "#0000ff", position: 100 },
  ])
  const [copied, setCopied] = useState(false)

  const addColorStop = () => {
    const newPosition =
      colorStops.length > 0 ? Math.min(100, Math.max(...colorStops.map((stop) => stop.position)) + 20) : 50

    setColorStops([...colorStops, { color: "#00ff00", position: newPosition }])
  }

  const removeColorStop = (index: number) => {
    if (colorStops.length > 2) {
      setColorStops(colorStops.filter((_, i) => i !== index))
    }
  }

  const updateColorStop = (index: number, field: "color" | "position", value: string | number) => {
    const updated = [...colorStops]
    updated[index] = { ...updated[index], [field]: value }
    setColorStops(updated)
  }

  const generateGradientCSS = () => {
    const sortedStops = [...colorStops].sort((a, b) => a.position - b.position)
    const stopsString = sortedStops.map((stop) => `${stop.color} ${stop.position}%`).join(", ")

    if (gradientType === "linear") {
      const dir = direction === "custom" ? `${angle[0]}deg` : direction
      return `linear-gradient(${dir}, ${stopsString})`
    } else {
      return `radial-gradient(circle, ${stopsString})`
    }
  }

  const gradientCSS = generateGradientCSS()

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(`background: ${gradientCSS};`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy CSS: ", err)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            CSS Gradient Generator
          </CardTitle>
          <CardDescription>Create beautiful CSS gradients with live preview</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Preview */}
          <div className="space-y-2">
            <Label>Preview</Label>
            <div className="w-full h-32 rounded-lg border" style={{ background: gradientCSS }} />
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Gradient Type</Label>
              <Select value={gradientType} onValueChange={setGradientType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="linear">Linear</SelectItem>
                  <SelectItem value="radial">Radial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {gradientType === "linear" && (
              <div className="space-y-2">
                <Label>Direction</Label>
                <Select value={direction} onValueChange={setDirection}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="to right">To Right</SelectItem>
                    <SelectItem value="to left">To Left</SelectItem>
                    <SelectItem value="to bottom">To Bottom</SelectItem>
                    <SelectItem value="to top">To Top</SelectItem>
                    <SelectItem value="to bottom right">To Bottom Right</SelectItem>
                    <SelectItem value="to bottom left">To Bottom Left</SelectItem>
                    <SelectItem value="to top right">To Top Right</SelectItem>
                    <SelectItem value="to top left">To Top Left</SelectItem>
                    <SelectItem value="custom">Custom Angle</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {gradientType === "linear" && direction === "custom" && (
            <div className="space-y-2">
              <Label>Angle: {angle[0]}°</Label>
              <Slider value={angle} onValueChange={setAngle} max={360} min={0} step={1} className="w-full" />
            </div>
          )}

          {/* Color Stops */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Color Stops</Label>
              <Button size="sm" onClick={addColorStop}>
                <Plus className="h-4 w-4 mr-1" />
                Add Color
              </Button>
            </div>

            <div className="space-y-3">
              {colorStops.map((stop, index) => (
                <div key={index} className="flex items-center gap-3 p-3 border rounded">
                  <Input
                    type="color"
                    value={stop.color}
                    onChange={(e) => updateColorStop(index, "color", e.target.value)}
                    className="w-12 h-8 p-0 border-0"
                  />
                  <Input
                    type="text"
                    value={stop.color}
                    onChange={(e) => updateColorStop(index, "color", e.target.value)}
                    className="flex-1"
                  />
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={stop.position}
                      onChange={(e) => updateColorStop(index, "position", Number.parseInt(e.target.value) || 0)}
                      className="w-16"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                  {colorStops.length > 2 && (
                    <Button size="sm" variant="ghost" onClick={() => removeColorStop(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Generated CSS */}
          <div className="space-y-2">
            <Label>Generated CSS</Label>
            <div className="flex items-center gap-2">
              <Input value={`background: ${gradientCSS};`} readOnly className="font-mono text-sm" />
              <Button onClick={copyToClipboard}>
                <Copy className="h-4 w-4 mr-1" />
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
