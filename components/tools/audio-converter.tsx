"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Music, Download } from "lucide-react"

function encodeWAV(audioBuffer: AudioBuffer, sampleRate: number, channels: number) {
  const length = audioBuffer.length
  const offline = new OfflineAudioContext(
    channels,
    Math.ceil((length * sampleRate) / audioBuffer.sampleRate),
    sampleRate,
  )
  const buffer = offline.createBuffer(channels, length, audioBuffer.sampleRate)
  for (let c = 0; c < channels; c++) {
    buffer.getChannelData(c).set(audioBuffer.getChannelData(Math.min(c, audioBuffer.numberOfChannels - 1)))
  }
  const src = offline.createBufferSource()
  src.buffer = buffer
  src.connect(offline.destination)
  src.start(0)

  return offline.startRendering().then((rendered) => {
    const chs = []
    for (let ch = 0; ch < channels; ch++) chs.push(rendered.getChannelData(ch))
    const interleaved = interleave(chs)
    return writeWav(interleaved, sampleRate, channels)
  })
}

function interleave(channels: Float32Array[]) {
  if (channels.length === 1) return channels[0]
  const length = channels[0].length
  const result = new Float32Array(length * channels.length)
  let idx = 0
  for (let i = 0; i < length; i++) {
    for (let c = 0; c < channels.length; c++) {
      result[idx++] = channels[c][i]
    }
  }
  return result
}

function writeWav(samples: Float32Array, sampleRate: number, channels: number) {
  const bytesPerSample = 2
  const blockAlign = channels * bytesPerSample
  const buffer = new ArrayBuffer(44 + samples.length * bytesPerSample)
  const view = new DataView(buffer)

  function writeString(offset: number, str: string) {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i))
  }
  function write16(offset: number, data: number) {
    view.setUint16(offset, data, true)
  }
  function write32(offset: number, data: number) {
    view.setUint32(offset, data, true)
  }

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

  let offset = 44
  for (let i = 0; i < samples.length; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]))
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true)
  }

  return new Blob([view], { type: "audio/wav" })
}

export function AudioConverter() {
  const [file, setFile] = useState<File | null>(null)
  const [outUrl, setOutUrl] = useState<string | null>(null)
  const [isConverting, setIsConverting] = useState(false)
  const [sampleRate, setSampleRate] = useState(44100)
  const [channels, setChannels] = useState(2)

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null
    setFile(f)
    setOutUrl(null)
  }

  const convert = async () => {
    if (!file) return
    setIsConverting(true)
    try {
      const arrayBuf = await file.arrayBuffer()
      const ctx = new AudioContext()
      const decoded = await ctx.decodeAudioData(arrayBuf.slice(0))
      const wavBlob = await encodeWAV(decoded, sampleRate, channels)
      const url = URL.createObjectURL(wavBlob)
      setOutUrl(url)
      await ctx.close()
    } catch (e) {
      console.error("[v0] audio convert error", e)
    } finally {
      setIsConverting(false)
    }
  }

  const download = () => {
    if (!outUrl) return
    const a = document.createElement("a")
    a.href = outUrl
    a.download = (file?.name?.replace(/\.\w+$/, "") || "audio") + `.wav`
    a.click()
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            Audio Converter
          </CardTitle>
          <CardDescription>Convert audio to WAV (client-side)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Upload audio</Label>
              <Input type="file" accept="audio/*" onChange={onUpload} />
            </div>
            <div className="space-y-2">
              <Label>Sample rate</Label>
              <select
                className="w-full border rounded h-10 px-2"
                value={sampleRate}
                onChange={(e) => setSampleRate(Number.parseInt(e.target.value))}
              >
                <option value={8000}>8000</option>
                <option value={16000}>16000</option>
                <option value={22050}>22050</option>
                <option value={44100}>44100</option>
                <option value={48000}>48000</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Channels</Label>
              <select
                className="w-full border rounded h-10 px-2"
                value={channels}
                onChange={(e) => setChannels(Number.parseInt(e.target.value))}
              >
                <option value={1}>Mono</option>
                <option value={2}>Stereo</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={convert} disabled={!file || isConverting}>
              {isConverting ? "Converting..." : "Convert to WAV"}
            </Button>
            <Button onClick={download} disabled={!outUrl} variant="outline">
              <Download className="h-4 w-4 mr-2" /> Download
            </Button>
          </div>
          {outUrl && <audio controls className="w-full" src={outUrl} />}
        </CardContent>
      </Card>
    </div>
  )
}
