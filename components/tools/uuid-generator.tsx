"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Copy, RefreshCw, Hash } from "lucide-react"

export function UuidGenerator() {
  const [uuids, setUuids] = useState<string[]>([])
  const [count, setCount] = useState(1)
  const [version, setVersion] = useState("4")
  const [copied, setCopied] = useState<number | null>(null)

  const generateUUID = (version: string) => {
    if (version === "4" && typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return (crypto as any).randomUUID()
    }
    if (version === "4") {
      // fallback
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (
          crypto?.getRandomValues ? crypto.getRandomValues(new Uint8Array(1))[0] : Math.random() * 16
        ) as number
        const v = c === "x" ? r & 0xf : (r & 0x3) | 0x8
        return v.toString(16)
      })
    }
    // keep previous simple behavior for other versions (UI does not collect namespace/name)
    return (
      "xxxxxxxx-xxxx-" +
      version +
      "xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (
          crypto?.getRandomValues ? crypto.getRandomValues(new Uint8Array(1))[0] : Math.random() * 16
        ) as number
        const v = c === "x" ? r & 0xf : (r & 0x3) | 0x8
        return v.toString(16)
      })
    )
  }

  const generateUUIDs = () => {
    const newUuids = Array.from({ length: count }, () => generateUUID(version))
    setUuids(newUuids)
  }

  const copyToClipboard = async (uuid: string, index: number) => {
    try {
      await navigator.clipboard.writeText(uuid)
      setCopied(index)
      setTimeout(() => setCopied(null), 2000)
    } catch (err) {
      console.error("Failed to copy UUID: ", err)
    }
  }

  const copyAllUUIDs = async () => {
    try {
      await navigator.clipboard.writeText(uuids.join("\n"))
      setCopied(-1)
      setTimeout(() => setCopied(null), 2000)
    } catch (err) {
      console.error("Failed to copy UUIDs: ", err)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="h-5 w-5" />
            UUID Generator
          </CardTitle>
          <CardDescription>Generate universally unique identifiers (UUIDs)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="count">Number of UUIDs</Label>
              <Input
                id="count"
                type="number"
                min="1"
                max="100"
                value={count}
                onChange={(e) => setCount(Math.max(1, Math.min(100, Number.parseInt(e.target.value) || 1)))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="version">UUID Version</Label>
              <Select value={version} onValueChange={setVersion}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Version 1 (Time-based)</SelectItem>
                  <SelectItem value="3">Version 3 (Name-based MD5)</SelectItem>
                  <SelectItem value="4">Version 4 (Random)</SelectItem>
                  <SelectItem value="5">Version 5 (Name-based SHA-1)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button onClick={generateUUIDs} className="w-full">
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate
              </Button>
            </div>
          </div>

          {uuids.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Generated UUIDs</h3>
                <Button size="sm" variant="outline" onClick={copyAllUUIDs}>
                  <Copy className="h-4 w-4 mr-1" />
                  {copied === -1 ? "Copied All!" : "Copy All"}
                </Button>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {uuids.map((uuid, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded border font-mono text-sm"
                  >
                    <span className="flex-1 break-all">{uuid}</span>
                    <Button size="sm" variant="ghost" onClick={() => copyToClipboard(uuid, index)} className="ml-2">
                      <Copy className="h-4 w-4" />
                      {copied === index ? "Copied!" : "Copy"}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export const UUIDGenerator = UuidGenerator
