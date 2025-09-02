"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Copy, Hash } from "lucide-react"

const enc = new TextEncoder()
async function digest(algo: AlgorithmIdentifier, text: string) {
  const buf = await crypto.subtle.digest(algo, enc.encode(text))
  return new Uint8Array(buf)
}
function toHex(bytes: Uint8Array) {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}
function toBase64(bytes: Uint8Array) {
  let bin = ""
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  // btoa expects binary string
  return typeof window !== "undefined" ? btoa(bin) : ""
}

export function TextHashGenerator() {
  const [text, setText] = useState("")
  const [algo, setAlgo] = useState<"SHA-256" | "SHA-384" | "SHA-512" | "SHA-1">("SHA-256")
  const [hex, setHex] = useState("")
  const [b64, setB64] = useState("")
  const [copied, setCopied] = useState<"hex" | "b64" | null>(null)

  const generate = async () => {
    try {
      const bytes = await digest(algo, text)
      setHex(toHex(bytes))
      setB64(toBase64(bytes))
    } catch (e) {
      console.error("[v0] hash error", e)
    }
  }

  const copy = async (val: string, which: "hex" | "b64") => {
    await navigator.clipboard.writeText(val)
    setCopied(which)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="h-5 w-5" />
            Text Hash Generator
          </CardTitle>
          <CardDescription>Generate hashes using Web Crypto (client-side)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Text</Label>
            <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text to hash..." />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <Label>Algorithm</Label>
              <select
                className="w-full border rounded h-10 px-2"
                value={algo}
                onChange={(e) => setAlgo(e.target.value as any)}
              >
                <option value="SHA-1">SHA-1</option>
                <option value="SHA-256">SHA-256</option>
                <option value="SHA-384">SHA-384</option>
                <option value="SHA-512">SHA-512</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button onClick={generate} disabled={!text.trim()}>
                Generate
              </Button>
            </div>
          </div>

          {hex && (
            <div className="space-y-2">
              <Label>Hex</Label>
              <div className="flex gap-2">
                <Input readOnly value={hex} className="font-mono text-xs" />
                <Button variant="outline" onClick={() => copy(hex, "hex")}>
                  <Copy className="h-4 w-4 mr-1" />
                  {copied === "hex" ? "Copied!" : "Copy"}
                </Button>
              </div>
            </div>
          )}
          {b64 && (
            <div className="space-y-2">
              <Label>Base64</Label>
              <div className="flex gap-2">
                <Input readOnly value={b64} className="font-mono text-xs" />
                <Button variant="outline" onClick={() => copy(b64, "b64")}>
                  <Copy className="h-4 w-4 mr-1" />
                  {copied === "b64" ? "Copied!" : "Copy"}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
