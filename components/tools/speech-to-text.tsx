"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Mic, MicOff, Copy, Trash2 } from "lucide-react"

export function SpeechToText() {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [isSupported, setIsSupported] = useState(true)
  const recognitionRef = useRef<any>(null)
  const { toast } = useToast()

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      setIsSupported(false)
      toast({
        title: "Not Supported",
        description: "Speech recognition is not supported in your browser.",
        variant: "destructive",
      })
      return
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    recognitionRef.current = new SpeechRecognition()

    recognitionRef.current.continuous = true
    recognitionRef.current.interimResults = true
    recognitionRef.current.lang = "en-US"

    recognitionRef.current.onstart = () => {
      setIsListening(true)
      toast({
        title: "Listening...",
        description: "Speak now, your speech will be converted to text.",
      })
    }

    recognitionRef.current.onresult = (event: any) => {
      let finalTranscript = ""
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript + " "
        }
      }
      if (finalTranscript) {
        setTranscript((prev) => prev + finalTranscript)
      }
    }

    recognitionRef.current.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error)
      setIsListening(false)
      toast({
        title: "Error",
        description: "Speech recognition failed. Please try again.",
        variant: "destructive",
      })
    }

    recognitionRef.current.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current.start()
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    setIsListening(false)
  }

  const copyToClipboard = async () => {
    if (!transcript.trim()) return

    try {
      await navigator.clipboard.writeText(transcript)
      toast({
        title: "Copied!",
        description: "Transcript copied to clipboard.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard.",
        variant: "destructive",
      })
    }
  }

  const clearTranscript = () => {
    setTranscript("")
    toast({
      title: "Cleared",
      description: "Transcript has been cleared.",
    })
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Mic className="h-5 w-5" />
            <span>Speech to Text</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Convert your speech to text using voice recognition
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-center">
            <Button
              onClick={isListening ? stopListening : startListening}
              disabled={!isSupported}
              className={`w-32 h-32 rounded-full ${
                isListening
                  ? "bg-gradient-to-r from-red-400 to-red-600 animate-pulse"
                  : "bg-gradient-to-r from-blue-400 to-cyan-500"
              } hover:opacity-90`}
            >
              {isListening ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
            </Button>
          </div>

          <div className="text-center">
            <p className="text-sm text-slate-400">
              {isListening ? "Listening... Click to stop" : "Click the microphone to start recording"}
            </p>
          </div>
        </CardContent>
      </Card>

      {transcript && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-white">
              <span>Transcript</span>
              <div className="flex gap-2">
                <Button
                  onClick={copyToClipboard}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
                <Button
                  onClick={clearTranscript}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white min-h-[150px]"
              placeholder="Your speech will appear here..."
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
