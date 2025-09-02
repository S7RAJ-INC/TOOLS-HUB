"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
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
  ArrowLeft,
  Sparkles,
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
} from "lucide-react"
import Link from "next/link"
import { ToolModal } from "@/components/tool-modal"

export default function ToolsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const tools = [
    {
      id: "image-converter",
      title: "Image Converter",
      description: "Convert PNG ↔ JPG ↔ WEBP",
      icon: ImageIcon,
      category: "Image",
      gradient: "from-blue-400 to-cyan-500",
      glow: "shadow-blue-500/25",
    },
    {
      id: "image-compressor",
      title: "Image Compressor",
      description: "Reduce image file size",
      icon: ImageIcon,
      category: "Image",
      gradient: "from-green-400 to-emerald-500",
      glow: "shadow-green-500/25",
    },
    {
      id: "image-cropper",
      title: "Image Cropper",
      description: "Crop images dynamically",
      icon: ImageIcon,
      category: "Image",
      gradient: "from-purple-400 to-pink-500",
      glow: "shadow-purple-500/25",
    },
    {
      id: "image-resizer",
      title: "Image Resizer",
      description: "Resize images to specific dimensions",
      icon: Crop,
      category: "Image",
      gradient: "from-orange-400 to-red-500",
      glow: "shadow-orange-500/25",
    },
    {
      id: "background-remover",
      title: "Background Remover",
      description: "Remove backgrounds from images",
      icon: Eraser,
      category: "Image",
      gradient: "from-violet-400 to-purple-500",
      glow: "shadow-violet-500/25",
    },
    {
      id: "video-converter",
      title: "Video Converter",
      description: "Convert video formats",
      icon: Video,
      category: "Video",
      gradient: "from-red-400 to-orange-500",
      glow: "shadow-red-500/25",
    },
    {
      id: "audio-converter",
      title: "Audio Converter",
      description: "Convert WAV ↔ MP3",
      icon: Music,
      category: "Audio",
      gradient: "from-indigo-400 to-purple-500",
      glow: "shadow-indigo-500/25",
    },
    {
      id: "audio-trimmer",
      title: "Audio Trimmer",
      description: "Trim audio files",
      icon: Music,
      category: "Audio",
      gradient: "from-pink-400 to-rose-500",
      glow: "shadow-pink-500/25",
    },
    {
      id: "text-to-speech",
      title: "Text to Speech",
      description: "Convert text to speech",
      icon: Volume2,
      category: "Audio",
      gradient: "from-orange-400 to-red-500",
      glow: "shadow-orange-500/25",
    },
    {
      id: "speech-to-text",
      title: "Speech to Text",
      description: "Convert speech to text",
      icon: Mic,
      category: "Audio",
      gradient: "from-green-400 to-teal-500",
      glow: "shadow-green-500/25",
    },
    {
      id: "pdf-merger",
      title: "PDF Merger",
      description: "Merge multiple PDF files",
      icon: FileImage,
      category: "PDF",
      gradient: "from-red-400 to-pink-500",
      glow: "shadow-red-500/25",
    },
    {
      id: "age-calculator",
      title: "Age Calculator",
      description: "Calculate exact age",
      icon: Calculator,
      category: "Calculator",
      gradient: "from-yellow-400 to-orange-500",
      glow: "shadow-yellow-500/25",
    },
    {
      id: "emi-calculator",
      title: "EMI Calculator",
      description: "Loan EMI calculator",
      icon: Calculator,
      category: "Calculator",
      gradient: "from-teal-400 to-cyan-500",
      glow: "shadow-teal-500/25",
    },
    {
      id: "sip-calculator",
      title: "SIP Calculator",
      description: "Investment calculator",
      icon: Calculator,
      category: "Calculator",
      gradient: "from-emerald-400 to-green-500",
      glow: "shadow-emerald-500/25",
    },
    {
      id: "unit-converter",
      title: "Unit Converter",
      description: "Convert units",
      icon: Ruler,
      category: "Calculator",
      gradient: "from-purple-400 to-indigo-500",
      glow: "shadow-purple-500/25",
    },
    {
      id: "bmi-calculator",
      title: "BMI Calculator",
      description: "Calculate BMI & category",
      icon: Heart,
      category: "Health",
      gradient: "from-pink-400 to-red-500",
      glow: "shadow-pink-500/25",
    },
    {
      id: "percentage-calculator",
      title: "Percentage Calculator",
      description: "Calculate percentages easily",
      icon: Percent,
      category: "Calculator",
      gradient: "from-cyan-400 to-blue-500",
      glow: "shadow-cyan-500/25",
    },
    {
      id: "tip-calculator",
      title: "Tip Calculator",
      description: "Calculate tips and split bills",
      icon: DollarSign,
      category: "Calculator",
      gradient: "from-lime-400 to-green-500",
      glow: "shadow-lime-500/25",
    },
    {
      id: "word-counter",
      title: "Word Counter",
      description: "Count words & characters",
      icon: FileText,
      category: "Text",
      gradient: "from-blue-400 to-indigo-500",
      glow: "shadow-blue-500/25",
    },
    {
      id: "base64-encoder",
      title: "Base64 Encoder/Decoder",
      description: "Encode/decode Base64",
      icon: Code,
      category: "Text",
      gradient: "from-violet-400 to-purple-500",
      glow: "shadow-violet-500/25",
    },
    {
      id: "markdown-previewer",
      title: "Markdown Previewer",
      description: "Preview markdown in real-time",
      icon: FileText,
      category: "Text",
      gradient: "from-slate-400 to-gray-500",
      glow: "shadow-slate-500/25",
    },
    {
      id: "qr-generator",
      title: "QR Code Generator",
      description: "Generate QR codes",
      icon: QrCode,
      category: "Utility",
      gradient: "from-slate-400 to-gray-500",
      glow: "shadow-slate-500/25",
    },
    {
      id: "barcode-generator",
      title: "Barcode Generator",
      description: "Generate various barcode formats",
      icon: Layers,
      category: "Utility",
      gradient: "from-indigo-400 to-purple-500",
      glow: "shadow-indigo-500/25",
    },
    {
      id: "timer-stopwatch",
      title: "Timer / Stopwatch",
      description: "Timer & stopwatch",
      icon: Timer,
      category: "Utility",
      gradient: "from-amber-400 to-yellow-500",
      glow: "shadow-amber-500/25",
    },
    {
      id: "website-screenshot",
      title: "Website Screenshot Tool",
      description: "Capture full-page screenshots of any website URL",
      icon: Camera,
      category: "Utility",
      gradient: "from-sky-400 to-blue-500",
      glow: "shadow-sky-500/25",
    },
    {
      id: "typing-speed-test",
      title: "Typing Speed Test",
      description: "Test and display your typing speed (WPM) with accuracy tracking",
      icon: Keyboard,
      category: "Utility",
      gradient: "from-lime-400 to-green-500",
      glow: "shadow-lime-500/25",
    },
    {
      id: "url-shortener",
      title: "URL Shortener with Analytics",
      description: "Create short links with click tracking and basic analytics",
      icon: LinkIcon,
      category: "Utility",
      gradient: "from-rose-400 to-pink-500",
      glow: "shadow-rose-500/25",
    },
    {
      id: "password-generator",
      title: "Password Generator",
      description: "Strong password generator",
      icon: Lock,
      category: "Security",
      gradient: "from-red-400 to-pink-500",
      glow: "shadow-red-500/25",
    },
    {
      id: "text-hash-generator",
      title: "Text Hash Generator",
      description: "Generate MD5, SHA1, SHA256 hashes",
      icon: Hash,
      category: "Security",
      gradient: "from-violet-400 to-purple-500",
      glow: "shadow-violet-500/25",
    },
    {
      id: "uuid-generator",
      title: "UUID Generator",
      description: "Generate unique identifiers",
      icon: Zap,
      category: "Security",
      gradient: "from-yellow-400 to-orange-500",
      glow: "shadow-yellow-500/25",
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated RGB Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 backdrop-blur-md bg-slate-900/30 border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-cyan-400" />
                <span className="text-lg font-semibold text-white">Tools Hub</span>
              </div>
            </div>
            <Badge variant="outline" className="border-cyan-500/50 text-cyan-400">
              {tools.length} Tools
            </Badge>
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Professional Tools
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Discover our collection of 50+ powerful tools designed to boost your productivity
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              placeholder="Search tools..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white placeholder-slate-400 focus:border-cyan-400/50"
            />
          </div>
        </motion.div>

        {/* Category Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className={`cursor-pointer transition-all duration-300 ${
                selectedCategory === category
                  ? "border-cyan-400 bg-cyan-400/20 text-cyan-300 shadow-lg shadow-cyan-500/20"
                  : "border-cyan-500/30 text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-500/10"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </motion.div>

        {/* Tools Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {filteredTools.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card
                className={`backdrop-blur-xl bg-slate-900/40 border-slate-700/50 hover:border-cyan-400/50 transition-all duration-500 cursor-pointer group ${tool.glow} hover:shadow-2xl hover:shadow-cyan-500/20 min-h-[200px]`}
                onClick={() => setSelectedTool(tool.id)}
              >
                <CardHeader className="pb-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${tool.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    <tool.icon className="h-8 w-8 text-white drop-shadow-lg" />
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <CardTitle className="text-white group-hover:text-cyan-400 transition-colors duration-300 text-lg font-bold">
                      {tool.title}
                    </CardTitle>
                    <Badge variant="secondary" className="text-xs bg-slate-800/50 text-slate-300 border-slate-600/50">
                      {tool.category}
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 text-sm leading-relaxed">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button
                    className={`w-full bg-gradient-to-r ${tool.gradient} hover:opacity-90 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold py-3 text-sm`}
                  >
                    Launch Tool
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredTools.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <p className="text-slate-400 text-lg">
              {searchTerm || selectedCategory !== "All"
                ? `No tools found matching your ${searchTerm ? "search" : "category filter"}.`
                : "No tools found matching your search."}
            </p>
            {(searchTerm || selectedCategory !== "All") && (
              <Button
                variant="outline"
                className="mt-4 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("All")
                }}
              >
                Clear Filters
              </Button>
            )}
          </motion.div>
        )}
      </div>

      {/* Tool Modal */}
      {selectedTool && (
        <ToolModal toolId={selectedTool} isOpen={!!selectedTool} onClose={() => setSelectedTool(null)} />
      )}
    </div>
  )
}
