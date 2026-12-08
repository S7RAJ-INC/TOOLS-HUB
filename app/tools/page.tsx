"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/language-provider"
import {
  ImageIcon,
  Video,
  Music,
  Calculator,
  QrCode,
  Lock,
  FileText,
  Volume2,
  Mic,
  Code,
  Ruler,
  Heart,
  Timer,
  Search,
  Camera,
  Keyboard,
  LinkIcon,
  FileImage,
  Hash,
  Percent,
  DollarSign,
  Eraser,
  Layers,
  Zap,
  Crop,
  Sparkles,
} from "lucide-react"
import { ToolModal } from "@/components/tool-modal"

export default function ToolsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const { t } = useLanguage()

  const tools = [
    {
      id: "image-converter",
      title: "Image Converter",
      description: "Convert PNG ↔ JPG ↔ WEBP",
      icon: ImageIcon,
      category: "Image",
      status: "active" as const,
    },
    {
      id: "image-compressor",
      title: "Image Compressor",
      description: "Reduce image file size",
      icon: ImageIcon,
      category: "Image",
      status: "active" as const,
    },
    {
      id: "image-cropper",
      title: "Image Cropper",
      description: "Crop images dynamically",
      icon: ImageIcon,
      category: "Image",
      status: "active" as const,
    },
    {
      id: "image-resizer",
      title: "Image Resizer",
      description: "Resize images to specific dimensions",
      icon: Crop,
      category: "Image",
      status: "active" as const,
    },
    {
      id: "background-remover",
      title: "Background Remover",
      description: "Remove backgrounds from images",
      icon: Eraser,
      category: "Image",
      status: "active" as const,
    },
    {
      id: "video-converter",
      title: "Video Converter",
      description: "Convert video formats",
      icon: Video,
      category: "Video",
      status: "coming-soon" as const,
    },
    {
      id: "audio-converter",
      title: "Audio Converter",
      description: "Convert WAV ↔ MP3",
      icon: Music,
      category: "Audio",
      status: "active" as const,
    },
    {
      id: "audio-trimmer",
      title: "Audio Trimmer",
      description: "Trim audio files",
      icon: Music,
      category: "Audio",
      status: "active" as const,
    },
    {
      id: "text-to-speech",
      title: "Text to Speech",
      description: "Convert text to speech",
      icon: Volume2,
      category: "Audio",
      status: "active" as const,
    },
    {
      id: "speech-to-text",
      title: "Speech to Text",
      description: "Convert speech to text",
      icon: Mic,
      category: "Audio",
      status: "active" as const,
    },
    {
      id: "pdf-merger",
      title: "PDF Merger",
      description: "Merge multiple PDF files",
      icon: FileImage,
      category: "PDF",
      status: "active" as const,
    },
    {
      id: "pdf-to-image",
      title: "PDF to Image",
      description: "Convert PDF pages to PNG images",
      icon: FileImage,
      category: "PDF",
      status: "active" as const,
    },
    {
      id: "age-calculator",
      title: "Age Calculator",
      description: "Calculate exact age",
      icon: Calculator,
      category: "Calculator",
      status: "active" as const,
    },
    {
      id: "emi-calculator",
      title: "EMI Calculator",
      description: "Loan EMI calculator",
      icon: Calculator,
      category: "Calculator",
      status: "active" as const,
    },
    {
      id: "sip-calculator",
      title: "SIP Calculator",
      description: "Investment calculator",
      icon: Calculator,
      category: "Calculator",
      status: "active" as const,
    },
    {
      id: "unit-converter",
      title: "Unit Converter",
      description: "Convert units",
      icon: Ruler,
      category: "Calculator",
      status: "active" as const,
    },
    {
      id: "bmi-calculator",
      title: "BMI Calculator",
      description: "Calculate BMI & category",
      icon: Heart,
      category: "Health",
      status: "active" as const,
    },
    {
      id: "percentage-calculator",
      title: "Percentage Calculator",
      description: "Calculate percentages easily",
      icon: Percent,
      category: "Calculator",
      status: "active" as const,
    },
    {
      id: "tip-calculator",
      title: "Tip Calculator",
      description: "Calculate tips and split bills",
      icon: DollarSign,
      category: "Calculator",
      status: "active" as const,
    },
    {
      id: "word-counter",
      title: "Word Counter",
      description: "Count words & characters",
      icon: FileText,
      category: "Text",
      status: "active" as const,
    },
    {
      id: "base64-encoder",
      title: "Base64 Encoder/Decoder",
      description: "Encode/decode Base64",
      icon: Code,
      category: "Text",
      status: "active" as const,
    },
    {
      id: "markdown-previewer",
      title: "Markdown Previewer",
      description: "Preview markdown in real-time",
      icon: FileText,
      category: "Text",
      status: "active" as const,
    },
    {
      id: "qr-generator",
      title: "QR Code Generator",
      description: "Generate QR codes",
      icon: QrCode,
      category: "Utility",
      status: "active" as const,
    },
    {
      id: "barcode-generator",
      title: "Barcode Generator",
      description: "Generate various barcode formats",
      icon: Layers,
      category: "Utility",
      status: "active" as const,
    },
    {
      id: "timer-stopwatch",
      title: "Timer / Stopwatch",
      description: "Timer & stopwatch",
      icon: Timer,
      category: "Utility",
      status: "active" as const,
    },
    {
      id: "website-screenshot",
      title: "Website Screenshot Tool",
      description: "Capture full-page screenshots of any website URL",
      icon: Camera,
      category: "Utility",
      status: "active" as const,
    },
    {
      id: "typing-speed-test",
      title: "Typing Speed Test",
      description: "Test and display your typing speed (WPM)",
      icon: Keyboard,
      category: "Utility",
      status: "active" as const,
    },
    {
      id: "url-shortener",
      title: "URL Shortener",
      description: "Create short links with click tracking",
      icon: LinkIcon,
      category: "Utility",
      status: "active" as const,
    },
    {
      id: "password-generator",
      title: "Password Generator",
      description: "Strong password generator",
      icon: Lock,
      category: "Security",
      status: "active" as const,
    },
    {
      id: "text-hash-generator",
      title: "Text Hash Generator",
      description: "Generate MD5, SHA1, SHA256 hashes",
      icon: Hash,
      category: "Security",
      status: "active" as const,
    },
    {
      id: "uuid-generator",
      title: "UUID Generator",
      description: "Generate unique identifiers",
      icon: Zap,
      category: "Security",
      status: "active" as const,
    },
    {
      id: "json-formatter",
      title: "JSON Formatter",
      description: "Format and validate JSON",
      icon: Code,
      category: "Text",
      status: "active" as const,
    },
    {
      id: "color-picker",
      title: "Color Picker",
      description: "Pick and convert colors",
      icon: Sparkles,
      category: "Utility",
      status: "active" as const,
    },
  ]

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      tool.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.category.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "All" || tool.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const categories = ["All", ...new Set(tools.map((tool) => tool.category))]

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {t.tools.title}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t.tools.description}
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder={t.tools.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <Card
              key={tool.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => tool.status === "active" && setSelectedTool(tool.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="p-2 rounded-md bg-primary/10">
                    <tool.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary">{tool.category}</Badge>
                    {tool.status === "coming-soon" && (
                      <Badge variant="outline">Soon</Badge>
                    )}
                  </div>
                </div>
                <CardTitle className="text-lg mt-4">{tool.title}</CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full"
                  disabled={tool.status === "coming-soon"}
                >
                  {tool.status === "coming-soon" ? "Coming Soon" : t.tools.launchTool}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No tools found matching your search.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("All")
              }}
            >
              {t.tools.clearFilters}
            </Button>
          </div>
        )}
      </div>

      {/* Tool Modal */}
      {selectedTool && (
        <ToolModal toolId={selectedTool} isOpen={!!selectedTool} onClose={() => setSelectedTool(null)} />
      )}
    </div>
  )
}
