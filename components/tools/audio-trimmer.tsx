"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Scissors, Download } from "lucide-react"

// reuse WAV helpers
function writeWav(samples: Float32Array, sampleRate: number, channels: number) {
  const bytesPerSample = 2
  const blockAlign = channels * bytesPerSample
  const buffer = new ArrayBuffer(44 + samples.length * bytesPerSample)
  const view = new DataView(buffer)
  const writeString = (o: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i))
  }
  const write16 = (o: number, d: number) => view.setUint16(o, d, true)
  const write32 = (o: number, d: number) => view.setUint32(o, d, true)
  writeString(0, "RIFF")
  write32(4, 36 + samples.length * bytesPerSample)
  writeString(8, "WAVE")
  writeString(12, "fmt ")
  write32(16, 16)
  write16(20, 1)
  write16(22, channels)
  write32(24, sampleRate)
  write32(28, sampleRate * blockAlign)
  write16(32, blockAlign)
  write16(34, 16)
  writeString(36, "data")
  write32(40, samples.length * bytesPerSample)
  let off = 44
  for (let i = 0; i < samples.length; i++, off += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]))
    view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true)
  }
  return new Blob([view], { type: "audio/wav" })
}

export function AudioTrimmer() {
  const [file, setFile] = useState<File | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [duration, setDuration] = useState(0)
  const [start, setStart] = useState(0)
  const [end, setEnd] = useState(0)
  const [outUrl, setOutUrl] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null
    setFile(f)
    setOutUrl(null)
    if (f) {
      const url = URL.createObjectURL(f)
      setAudioUrl(url)
    } else {
      setAudioUrl(null)
    }
  }

  useEffect(() => {
    if (audioRef.current) {
      const el = audioRef.current
      const onLoaded = () => {
        setDuration(el.duration || 0)
        setEnd(el.duration || 0)
      }
      el.addEventListener("loadedmetadata", onLoaded)
      return () => el.removeEventListener("loadedmetadata", onLoaded)
    }
  }, [audioUrl])

  const trim = async () => {
    if (!file) return
    const arrayBuf = await file.arrayBuffer()
    const ctx = new AudioContext()
    const decoded = await ctx.decodeAudioData(arrayBuf.slice(0))
    const s = Math.max(0, Math.min(start, decoded.duration))
    const e = Math.max(s, Math.min(end || decoded.duration, decoded.duration))
    const sIdx = Math.floor(s * decoded.sampleRate)
    const eIdx = Math.floor(e * decoded.sampleRate)
    const frames = eIdx - sIdx
    const out = new AudioBuffer({
      length: frames,
      sampleRate: decoded.sampleRate,
      numberOfChannels: decoded.numberOfChannels,
    })
    for (let ch = 0; ch < out.numberOfChannels; ch++) {
      out.getChannelData(ch).set(decoded.getChannelData(ch).slice(sIdx, eIdx))
    }
    // interleave/export
    const chs: Float32Array[] = []
    for (let c = 0; c < out.numberOfChannels; c++) chs.push(out.getChannelData(c))
    const samples =
      chs.length === 1
        ? chs[0]
        : (() => {
            const length = chs[0].length,
              res = new Float32Array(length * chs.length)
            let i = 0
            for (let idx = 0; idx < length; idx++) for (let c = 0; c < chs.length; c++) res[i++] = chs[c][idx]
            return res
          })()
    const blob = writeWav(samples, out.sampleRate, out.numberOfChannels)
    const url = URL.createObjectURL(blob)
    setOutUrl(url)
    await ctx.close()
  }

  const download = () => {
    if (!outUrl) return
    const a = document.createElement("a")
    a.href = outUrl
    a.download = (file?.name?.replace(/\.\w+$/, "") || "audio") + "_trim.wav"
    a.click()
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scissors className="h-5 w-5" />
            Audio Trimmer
          </CardTitle>
          <CardDescription>Trim an audio file and export WAV</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Upload audio</Label>
              <Input type="file" accept="audio/*" onChange={onUpload} />
            </div>
            <div className="space-y-2">
              <Label>Start (s)</Label>
              <Input
                type="number"
                value={start}
                onChange={(e) => setStart(Number.parseFloat(e.target.value) || 0)}
                min={0}
                max={end || duration}
              />
            </div>
            <div className="space-y-2">
              <Label>End (s)</Label>
              <Input
                type="number"
                value={end}
                onChange={(e) => setEnd(Number.parseFloat(e.target.value) || 0)}
                min={start || 0}
                max={duration || 0}
              />
            </div>
          </div>
          {audioUrl && <audio controls ref={audioRef} className="w-full" src={audioUrl} />}
          <div className="flex gap-2">
            <Button onClick={trim} disabled={!file}>
              Trim
            </Button>
            <Button onClick={download} disabled={!outUrl} variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
