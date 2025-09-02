"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

// Import all tool components
import { ImageConverter } from "@/components/tools/image-converter"
import { ImageCompressor } from "@/components/tools/image-compressor"
import { ImageCropper } from "@/components/tools/image-cropper"
import { VideoConverter } from "@/components/tools/video-converter"
import { AudioConverter } from "@/components/tools/audio-converter"
import { AudioTrimmer } from "@/components/tools/audio-trimmer"
import { AgeCalculator } from "@/components/tools/age-calculator"
import { EMICalculator } from "@/components/tools/emi-calculator"
import { SIPCalculator } from "@/components/tools/sip-calculator"
import { QRGenerator } from "@/components/tools/qr-generator"
import { PasswordGenerator } from "@/components/tools/password-generator"
import { WordCounter } from "@/components/tools/word-counter"
import { Base64Encoder } from "@/components/tools/base64-encoder"
import { ColorPicker } from "@/components/tools/color-picker"
import { TextToSpeech } from "@/components/tools/text-to-speech"
import { SpeechToText } from "@/components/tools/speech-to-text"
import { JSONFormatter } from "@/components/tools/json-formatter"
import { UnitConverter } from "@/components/tools/unit-converter"
import { BMICalculator } from "@/components/tools/bmi-calculator"
import { TimerStopwatch } from "@/components/tools/timer-stopwatch"
import { WebsiteScreenshot } from "@/components/tools/website-screenshot"
import { TypingSpeedTest } from "@/components/tools/typing-speed-test"
import { UrlShortener } from "@/components/tools/url-shortener"
import { ImageResizer } from "@/components/tools/image-resizer"
import { BackgroundRemover } from "@/components/tools/background-remover"
import { PDFMerger } from "@/components/tools/pdf-merger"
import { PercentageCalculator } from "@/components/tools/percentage-calculator"
import { TipCalculator } from "@/components/tools/tip-calculator"
import { MarkdownPreviewer } from "@/components/tools/markdown-previewer"
import { BarcodeGenerator } from "@/components/tools/barcode-generator"
import { TextHashGenerator } from "@/components/tools/text-hash-generator"
import { UUIDGenerator } from "@/components/tools/uuid-generator"

interface ToolModalProps {
  toolId: string
  isOpen: boolean
  onClose: () => void
}

const toolComponents: Record<string, React.ComponentType> = {
  "image-converter": ImageConverter,
  "image-compressor": ImageCompressor,
  "image-cropper": ImageCropper,
  "video-converter": VideoConverter,
  "audio-converter": AudioConverter,
  "audio-trimmer": AudioTrimmer,
  "age-calculator": AgeCalculator,
  "emi-calculator": EMICalculator,
  "sip-calculator": SIPCalculator,
  "qr-generator": QRGenerator,
  "password-generator": PasswordGenerator,
  "word-counter": WordCounter,
  "base64-encoder": Base64Encoder,
  "color-picker": ColorPicker,
  "text-to-speech": TextToSpeech,
  "speech-to-text": SpeechToText,
  "json-formatter": JSONFormatter,
  "unit-converter": UnitConverter,
  "bmi-calculator": BMICalculator,
  "timer-stopwatch": TimerStopwatch,
  "website-screenshot": WebsiteScreenshot,
  "typing-speed-test": TypingSpeedTest,
  "url-shortener": UrlShortener,
  "image-resizer": ImageResizer,
  "background-remover": BackgroundRemover,
  "pdf-merger": PDFMerger,
  "percentage-calculator": PercentageCalculator,
  "tip-calculator": TipCalculator,
  "markdown-previewer": MarkdownPreviewer,
  "barcode-generator": BarcodeGenerator,
  "text-hash-generator": TextHashGenerator,
  "uuid-generator": UUIDGenerator,
}

const toolTitles: Record<string, string> = {
  "image-converter": "Image Converter",
  "image-compressor": "Image Compressor",
  "image-cropper": "Image Cropper",
  "video-converter": "Video Converter",
  "audio-converter": "Audio Converter",
  "audio-trimmer": "Audio Trimmer",
  "age-calculator": "Age Calculator",
  "emi-calculator": "EMI Calculator",
  "sip-calculator": "SIP Calculator",
  "qr-generator": "QR Code Generator",
  "password-generator": "Password Generator",
  "word-counter": "Word Counter",
  "base64-encoder": "Base64 Encoder/Decoder",
  "color-picker": "Color Picker",
  "text-to-speech": "Text to Speech",
  "speech-to-text": "Speech to Text",
  "json-formatter": "JSON Formatter",
  "unit-converter": "Unit Converter",
  "bmi-calculator": "BMI Calculator",
  "timer-stopwatch": "Timer / Stopwatch",
  "website-screenshot": "Website Screenshot Tool",
  "typing-speed-test": "Typing Speed Test",
  "url-shortener": "URL Shortener with Analytics",
  "image-resizer": "Image Resizer",
  "background-remover": "Background Remover",
  "pdf-merger": "PDF Merger",
  "percentage-calculator": "Percentage Calculator",
  "tip-calculator": "Tip Calculator",
  "markdown-previewer": "Markdown Previewer",
  "barcode-generator": "Barcode Generator",
  "text-hash-generator": "Text Hash Generator",
  "uuid-generator": "UUID Generator",
}

export function ToolModal({ toolId, isOpen, onClose }: ToolModalProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const ToolComponent = toolComponents[toolId]
  const toolTitle = toolTitles[toolId]

  if (!ToolComponent) {
    return null
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto backdrop-blur-md bg-slate-900/95 border-cyan-500/30 text-white">
            <DialogHeader className="border-b border-slate-700/30 pb-4">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-2xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {toolTitle}
                </DialogTitle>
                <Button variant="ghost" size="sm" onClick={onClose} className="text-slate-400 hover:text-white">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </DialogHeader>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="py-6"
            >
              <ToolComponent />
            </motion.div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  )
}
