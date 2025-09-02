"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { FileText, Hash, Clock, Eye } from "lucide-react"

export function WordCounter() {
  const [text, setText] = useState("")
  const [stats, setStats] = useState({
    characters: 0,
    charactersNoSpaces: 0,
    words: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: 0,
  })

  useEffect(() => {
    const calculateStats = () => {
      const characters = text.length
      const charactersNoSpaces = text.replace(/\s/g, "").length
      const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length
      const sentences = text.trim() === "" ? 0 : text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
      const paragraphs = text.trim() === "" ? 0 : text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      const readingTime = Math.ceil(words / 200) // Average reading speed: 200 words per minute

      setStats({
        characters,
        charactersNoSpaces,
        words,
        sentences,
        paragraphs,
        readingTime,
      })
    }

    calculateStats()
  }, [text])

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <FileText className="h-5 w-5" />
            <span>Word Counter</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Count words, characters, sentences, and more in your text
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Start typing or paste your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white min-h-[200px]"
          />
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Hash className="h-5 w-5 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.words}</div>
            <div className="text-sm text-slate-400">Words</div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <FileText className="h-5 w-5 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.characters}</div>
            <div className="text-sm text-slate-400">Characters</div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Eye className="h-5 w-5 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.charactersNoSpaces}</div>
            <div className="text-sm text-slate-400">No Spaces</div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Hash className="h-5 w-5 text-yellow-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.sentences}</div>
            <div className="text-sm text-slate-400">Sentences</div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <FileText className="h-5 w-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.paragraphs}</div>
            <div className="text-sm text-slate-400">Paragraphs</div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Clock className="h-5 w-5 text-orange-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.readingTime}</div>
            <div className="text-sm text-slate-400">Min Read</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
