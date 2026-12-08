"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Copy, RefreshCw, Hash } from "lucide-react"

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Convert a UUID string to a 16-byte Uint8Array. */
function uuidToBytes(uuid: string): Uint8Array {
  const hex = uuid.replace(/-/g, "")
  if (hex.length !== 32) throw new Error("Invalid UUID")
  const bytes = new Uint8Array(16)
  for (let i = 0; i < 16; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  }
  return bytes
}

/** Format 16 bytes as a UUID string. */
function bytesToUuid(b: Uint8Array): string {
  const h = Array.from(b)
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("")
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
}

/** Fill n bytes with crypto-random values. */
function randomBytes(n: number): Uint8Array {
  const buf = new Uint8Array(n)
  crypto.getRandomValues(buf)
  return buf
}

// ---------------------------------------------------------------------------
// V4 — Random
// ---------------------------------------------------------------------------

function generateV4(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return (crypto as Crypto & { randomUUID(): string }).randomUUID()
  }
  // Fallback
  const b = randomBytes(16)
  b[6] = (b[6] & 0x0f) | 0x40 // version 4
  b[8] = (b[8] & 0x3f) | 0x80 // variant 10xx
  return bytesToUuid(b)
}

// ---------------------------------------------------------------------------
// V1 — Time-based
// ---------------------------------------------------------------------------

function generateV1(): string {
  // 100-ns intervals from Oct 15 1582 to Unix epoch
  const OFFSET = 122192928000000000n
  const nowMs = BigInt(Date.now())
  const timestamp = nowMs * 10000n + OFFSET

  const timeLow = Number(timestamp & 0xffffffffn)
  const timeMid = Number((timestamp >> 32n) & 0xffffn)
  const timeHiAndVersion = Number((timestamp >> 48n) & 0x0fffn) | 0x1000

  // 14-bit clock sequence with variant 10xx
  const clockSeqRaw = randomBytes(2)
  const clockSeq = ((clockSeqRaw[0] & 0x3f) | 0x80) * 256 + clockSeqRaw[1]

  // 48-bit node (random, since browser has no MAC access)
  const node = randomBytes(6)

  const tl = timeLow.toString(16).padStart(8, "0")
  const tm = timeMid.toString(16).padStart(4, "0")
  const thv = timeHiAndVersion.toString(16).padStart(4, "0")
  const cs = clockSeq.toString(16).padStart(4, "0")
  const nd = Array.from(node)
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("")

  return `${tl}-${tm}-${thv}-${cs}-${nd}`
}

// ---------------------------------------------------------------------------
// MD5 — compact pure-JS implementation (needed for V3)
// Based on the RFC 1321 specification.
// ---------------------------------------------------------------------------

function md5(input: Uint8Array): Uint8Array {
  // Per-round shift amounts
  const S = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5,  9, 14, 20, 5,  9, 14, 20, 5,  9, 14, 20, 5,  9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
  ]

  // Precomputed table: T[i] = floor(abs(sin(i+1)) * 2^32)
  const T = new Uint32Array([
    0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee,
    0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501,
    0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be,
    0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821,
    0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa,
    0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8,
    0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed,
    0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a,
    0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c,
    0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70,
    0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05,
    0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665,
    0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039,
    0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1,
    0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1,
    0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391,
  ])

  // Pre-processing: add padding and length
  const msgLen = input.length
  const bitLen = msgLen * 8
  // Pad to 448 mod 512 bits (56 mod 64 bytes), then append 8-byte little-endian length
  const padLen = msgLen % 64 < 56 ? 56 - (msgLen % 64) : 120 - (msgLen % 64)
  const padded = new Uint8Array(msgLen + padLen + 8)
  padded.set(input)
  padded[msgLen] = 0x80
  // Append length as 64-bit little-endian (we only handle lengths < 2^32 bits)
  const dv = new DataView(padded.buffer)
  dv.setUint32(msgLen + padLen, bitLen >>> 0, true)
  dv.setUint32(msgLen + padLen + 4, Math.floor(bitLen / 2 ** 32), true)

  // Initial hash values
  let a0 = 0x67452301
  let b0 = 0xefcdab89
  let c0 = 0x98badcfe
  let d0 = 0x10325476

  const rot32 = (x: number, n: number) => ((x << n) | (x >>> (32 - n))) >>> 0

  // Process each 512-bit (64-byte) chunk
  for (let offset = 0; offset < padded.length; offset += 64) {
    const M = new Uint32Array(16)
    for (let j = 0; j < 16; j++) {
      M[j] = dv.getUint32(offset + j * 4, true)
    }

    let A = a0, B = b0, C = c0, D = d0

    for (let i = 0; i < 64; i++) {
      let F: number, g: number
      if (i < 16) {
        F = (B & C) | (~B & D)
        g = i
      } else if (i < 32) {
        F = (D & B) | (~D & C)
        g = (5 * i + 1) % 16
      } else if (i < 48) {
        F = B ^ C ^ D
        g = (3 * i + 5) % 16
      } else {
        F = C ^ (B | ~D)
        g = (7 * i) % 16
      }
      F = (F + A + T[i] + M[g]) >>> 0
      A = D
      D = C
      C = B
      B = (B + rot32(F, S[i])) >>> 0
    }

    a0 = (a0 + A) >>> 0
    b0 = (b0 + B) >>> 0
    c0 = (c0 + C) >>> 0
    d0 = (d0 + D) >>> 0
  }

  // Output as little-endian bytes
  const out = new Uint8Array(16)
  const outDv = new DataView(out.buffer)
  outDv.setUint32(0, a0, true)
  outDv.setUint32(4, b0, true)
  outDv.setUint32(8, c0, true)
  outDv.setUint32(12, d0, true)
  return out
}

// ---------------------------------------------------------------------------
// V3 — Name-based MD5
// ---------------------------------------------------------------------------

function generateV3(namespaceUuid: string, name: string): string {
  const nsBytes = uuidToBytes(namespaceUuid)
  const nameBytes = new TextEncoder().encode(name)
  const combined = new Uint8Array(nsBytes.length + nameBytes.length)
  combined.set(nsBytes)
  combined.set(nameBytes, nsBytes.length)

  const hash = md5(combined)
  hash[6] = (hash[6] & 0x0f) | 0x30 // version 3
  hash[8] = (hash[8] & 0x3f) | 0x80 // variant 10xx
  return bytesToUuid(hash)
}

// ---------------------------------------------------------------------------
// V5 — Name-based SHA-1
// ---------------------------------------------------------------------------

async function generateV5(namespaceUuid: string, name: string): Promise<string> {
  const nsBytes = uuidToBytes(namespaceUuid)
  const nameBytes = new TextEncoder().encode(name)
  const combined = new Uint8Array(nsBytes.length + nameBytes.length)
  combined.set(nsBytes)
  combined.set(nameBytes, nsBytes.length)

  const hashBuffer = await crypto.subtle.digest("SHA-1", combined)
  const hash = new Uint8Array(hashBuffer).slice(0, 16)
  hash[6] = (hash[6] & 0x0f) | 0x50 // version 5
  hash[8] = (hash[8] & 0x3f) | 0x80 // variant 10xx
  return bytesToUuid(hash)
}

// ---------------------------------------------------------------------------
// DNS namespace UUID (pre-fill default)
// ---------------------------------------------------------------------------

const DNS_NAMESPACE = "6ba7b810-9dad-11d1-80b4-00c04fd430c8"

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function UuidGenerator() {
  const [uuids, setUuids] = useState<string[]>([])
  const [count, setCount] = useState(1)
  const [version, setVersion] = useState("4")
  const [namespace, setNamespace] = useState(DNS_NAMESPACE)
  const [name, setName] = useState("")
  const [copied, setCopied] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  const needsNameFields = version === "3" || version === "5"
  const isDisabled = needsNameFields && (!namespace.trim() || !name.trim())

  const generateUUIDs = async () => {
    setError(null)
    try {
      let results: string[] = []

      if (version === "4") {
        results = Array.from({ length: count }, generateV4)
      } else if (version === "1") {
        results = Array.from({ length: count }, generateV1)
      } else if (version === "3") {
        // V3 is synchronous — same hash for same inputs, so generate once and repeat
        const single = generateV3(namespace.trim(), name.trim())
        results = Array.from({ length: count }, () => single)
      } else if (version === "5") {
        // V5 is async; same inputs → same hash, so await once then repeat
        const single = await generateV5(namespace.trim(), name.trim())
        results = Array.from({ length: count }, () => single)
      }

      setUuids(results)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate UUID")
    }
  }

  const copyToClipboard = async (uuid: string, index: number) => {
    try {
      await navigator.clipboard.writeText(uuid)
      setCopied(index)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      // clipboard unavailable
    }
  }

  const copyAllUUIDs = async () => {
    try {
      await navigator.clipboard.writeText(uuids.join("\n"))
      setCopied(-1)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      // clipboard unavailable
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
                onChange={(e) =>
                  setCount(Math.max(1, Math.min(100, Number.parseInt(e.target.value) || 1)))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="version">UUID Version</Label>
              <Select value={version} onValueChange={(v) => { setVersion(v); setUuids([]); setError(null) }}>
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
              <Button onClick={generateUUIDs} className="w-full" disabled={isDisabled}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate
              </Button>
            </div>
          </div>

          {/* Namespace + Name fields — only shown for V3 and V5 */}
          {needsNameFields && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="namespace">Namespace UUID</Label>
                <Input
                  id="namespace"
                  placeholder={DNS_NAMESPACE}
                  value={namespace}
                  onChange={(e) => setNamespace(e.target.value)}
                  className="font-mono text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="e.g. example.com"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Note: V3/V5 always produce the same UUID for the same namespace+name */}
          {needsNameFields && (
            <p className="text-xs text-muted-foreground">
              V{version} is deterministic — the same namespace and name always produce the same UUID.
              The count field will repeat the result.
            </p>
          )}

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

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
                    className="flex items-center justify-between p-3 bg-muted rounded border font-mono text-sm"
                  >
                    <span className="flex-1 break-all">{uuid}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(uuid, index)}
                      className="ml-2"
                    >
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
