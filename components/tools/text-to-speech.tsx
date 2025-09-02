"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useToast } from "@/hooks/use-toast"
import { Volume2, Play, Square, Pause } from "lucide-react"

export function TextToSpeech() {
  const [text, setText] = useState("")
  const [voice, setVoice] = useState("")
  const [rate, setRate] = useState([1])
  const [pitch, setPitch] = useState([1])
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const { toast } = useToast()

  const speak = () => {
    if (!text.trim()) {
      toast({
        title: "Error",
        description: "Please enter text to convert to speech.",
        variant: "destructive",
      })
      return
    }

    if ("speechSynthesis" in window) {
      // Stop any ongoing speech
      window.speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = rate[0]
      utterance.pitch = pitch[0]

      if (voice) {
        const voices = window.speechSynthesis.getVoices()
        const selectedVoice = voices.find((v) => v.name === voice)
        if (selectedVoice) {
          utterance.voice = selectedVoice
        }
      }

      utterance.onstart = () => {
        setIsPlaying(true)
        setIsPaused(false)
      }

      utterance.onend = () => {
        setIsPlaying(false)
        setIsPaused(false)
      }

      utterance.onerror = () => {
        setIsPlaying(false)
        setIsPaused(false)
        toast({
          title: "Error",
          description: "Failed to convert text to speech.",
          variant: "destructive",
        })
      }

      window.speechSynthesis.speak(utterance)
    } else {
      toast({
        title: "Not Supported",
        description: "Text-to-speech is not supported in your browser.",
        variant: "destructive",
      })
    }
  }

  const pause = () => {
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause()
      setIsPaused(true)
    }
  }

  const resume = () => {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume()
      setIsPaused(false)
    }
  }

  const stop = () => {
    window.speechSynthesis.cancel()
    setIsPlaying(false)
    setIsPaused(false)
  }

  const getVoices = () => {
    if ("speechSynthesis" in window) {
      return window.speechSynthesis.getVoices()
    }
    return []
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Volume2 className="h-5 w-5" />
            <span>Text to Speech</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Convert text to speech with customizable voice settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Text</label>
            <Textarea
              placeholder="Enter text to convert to speech..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white min-h-[120px]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Voice</label>
              <Select value={voice} onValueChange={setVoice}>
                <SelectTrigger className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white">
                  <SelectValue placeholder="Select voice" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-md bg-slate-900/90 border-slate-700/50">
                  {getVoices().map((v, index) => (
                    <SelectItem key={index} value={v.name} className="text-white">
                      {v.name} ({v.lang})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Speed: {rate[0]}</label>
              <Slider value={rate} onValueChange={setRate} max={2} min={0.5} step={0.1} className="w-full" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Pitch: {pitch[0]}</label>
            <Slider value={pitch} onValueChange={setPitch} max={2} min={0.5} step={0.1} className="w-full" />
          </div>

          <div className="flex gap-2">
            {!isPlaying ? (
              <Button onClick={speak} className="bg-gradient-to-r from-green-400 to-emerald-500 hover:opacity-90">
                <Play className="h-4 w-4 mr-2" />
                Speak
              </Button>
            ) : (
              <>
                {isPaused ? (
                  <Button onClick={resume} className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90">
                    <Play className="h-4 w-4 mr-2" />
                    Resume
                  </Button>
                ) : (
                  <Button onClick={pause} className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:opacity-90">
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                )}
                <Button
                  onClick={stop}
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
                >
                  <Square className="h-4 w-4 mr-2" />
                  Stop
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
