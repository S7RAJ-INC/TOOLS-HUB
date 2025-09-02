"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Code, Copy, RotateCcw } from "lucide-react"

export function JSONFormatter() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [mode, setMode] = useState<"format" | "minify">("format")
  const { toast } = useToast()

  const processJSON = () => {
    if (!input.trim()) {
      toast({
        title: "Error",
        description: "Please enter JSON to process.",
        variant: "destructive",
      })
      return
    }

    try {
      const parsed = JSON.parse(input)

      if (mode === "format") {
        const formatted = JSON.stringify(parsed, null, 2)
        setOutput(formatted)
        toast({
          title: "Success!",
          description: "JSON formatted successfully.",
        })
      } else {
        const minified = JSON.stringify(parsed)
        setOutput(minified)
        toast({
          title: "Success!",
          description: "JSON minified successfully.",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Invalid JSON format. Please check your input.",
        variant: "destructive",
      })
    }
  }

  const copyToClipboard = async () => {
    if (!output) return

    try {
      await navigator.clipboard.writeText(output)
      toast({
        title: "Copied!",
        description: "Formatted JSON copied to clipboard.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard.",
        variant: "destructive",
      })
    }
  }

  const switchMode = () => {
    setMode(mode === "format" ? "minify" : "format")
    setOutput("")
  }

  const validateJSON = () => {
    if (!input.trim()) return null

    try {
      JSON.parse(input)
      return { valid: true, message: "Valid JSON" }
    } catch (error) {
      return { valid: false, message: (error as Error).message }
    }
  }

  const validation = validateJSON()

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Code className="h-5 w-5" />
            <span>JSON {mode === "format" ? "Formatter" : "Minifier"}</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            {mode === "format" ? "Format and beautify JSON data" : "Minify JSON to reduce size"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-slate-300">
              Mode: <span className="font-medium text-white">{mode === "format" ? "Format" : "Minify"}</span>
            </div>
            <Button
              onClick={switchMode}
              variant="outline"
              size="sm"
              className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Switch to {mode === "format" ? "Minify" : "Format"}
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">JSON Input</label>
            <Textarea
              placeholder="Paste your JSON here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white min-h-[150px] font-mono text-sm"
            />
          </div>

          {validation && (
            <div
              className={`text-sm p-2 rounded ${
                validation.valid
                  ? "text-green-400 bg-green-500/10 border border-green-500/30"
                  : "text-red-400 bg-red-500/10 border border-red-500/30"
              }`}
            >
              {validation.message}
            </div>
          )}

          <Button
            onClick={processJSON}
            disabled={!validation?.valid}
            className="w-full bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90"
          >
            <Code className="h-4 w-4 mr-2" />
            {mode === "format" ? "Format JSON" : "Minify JSON"}
          </Button>
        </CardContent>
      </Card>

      {output && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-white">
              <span>{mode === "format" ? "Formatted" : "Minified"} JSON</span>
              <Button
                onClick={copyToClipboard}
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={output}
              readOnly
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white min-h-[200px] font-mono text-sm"
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
