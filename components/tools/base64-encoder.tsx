"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Code, Copy, RotateCcw } from "lucide-react"

export function Base64Encoder() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [mode, setMode] = useState<"encode" | "decode">("encode")
  const { toast } = useToast()

  const processText = () => {
    if (!input.trim()) {
      toast({
        title: "Error",
        description: "Please enter text to process.",
        variant: "destructive",
      })
      return
    }

    try {
      if (mode === "encode") {
        const encoded = btoa(encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode(parseInt(p1, 16))))
        setOutput(encoded)
        toast({
          title: "Success!",
          description: "Text encoded to Base64.",
        })
      } else {
        const decoded = decodeURIComponent(atob(input).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''))
        setOutput(decoded)
        toast({
          title: "Success!",
          description: "Base64 decoded to text.",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: mode === "decode" ? "Invalid Base64 string. Make sure it was encoded with this tool or standard Base64." : "Failed to encode text.",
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
        description: "Result copied to clipboard.",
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
    setMode(mode === "encode" ? "decode" : "encode")
    setInput("")
    setOutput("")
  }

  return (
    <div className="space-y-6">
      <Card className="">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Code className="h-5 w-5" />
            <span>Base64 {mode === "encode" ? "Encoder" : "Decoder"}</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            {mode === "encode" ? "Encode text to Base64 format" : "Decode Base64 to readable text"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-slate-300">
              Mode: <span className="font-medium text-white">{mode === "encode" ? "Encode" : "Decode"}</span>
            </div>
            <Button
              onClick={switchMode}
              variant="outline"
              size="sm"
              className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Switch to {mode === "encode" ? "Decode" : "Encode"}
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">
              {mode === "encode" ? "Text to Encode" : "Base64 to Decode"}
            </label>
            <Textarea
              placeholder={mode === "encode" ? "Enter text to encode..." : "Enter Base64 string to decode..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white min-h-[120px]"
            />
          </div>

          <Button onClick={processText} className="w-full bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90">
            <Code className="h-4 w-4 mr-2" />
            {mode === "encode" ? "Encode" : "Decode"}
          </Button>
        </CardContent>
      </Card>

      {output && (
        <Card className="">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-white">
              <span>Result</span>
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
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white min-h-[120px] font-mono text-sm"
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
