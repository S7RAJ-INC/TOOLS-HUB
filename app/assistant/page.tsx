"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ArrowLeft, Bot, User, Send, Loader2, Trash2, Download } from "lucide-react"
import { useToast } from "@/components/ui/use-toast" // Import useToast

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const cleanResponse = (text: string): string => {
  return text
    .replace(/[*_~`#]/g, "") // Remove markdown characters
    .replace(/\*\*(.*?)\*\*/g, "$1") // Remove bold markdown
    .replace(/\*(.*?)\*/g, "$1") // Remove italic markdown
    .replace(/`(.*?)`/g, "$1") // Remove code markdown
    .replace(/#{1,6}\s/g, "") // Remove heading markdown
    .replace(/^\s*[-*+]\s/gm, "• ") // Convert markdown lists to bullet points
    .replace(/^\s*\d+\.\s/gm, "• ") // Convert numbered lists to bullet points
    .trim()
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your AI assistant powered by Gemini. I'm here to help you with questions, provide information, and assist with various tasks. How can I help you today?",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast() // Declare useToast

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: inputMessage,
          history: messages.filter((m) => m.role !== "assistant" || m.id !== "1"),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response")
      }

      const cleanedResponse = cleanResponse(data.response)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: cleanedResponse,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error:", error)
      toast({
        title: "Error",
        description:
          error instanceof Error
            ? error.message
            : "Failed to get response from AI assistant. Please check if GEMINI_API_KEY is configured.",
        variant: "destructive",
      })

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "I apologize, but I encountered an error while processing your request. Please ensure the Gemini API key is properly configured in your environment variables.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content:
          "Hello! I'm your AI assistant powered by Gemini. I'm here to help you with questions, provide information, and assist with various tasks. How can I help you today?",
        timestamp: new Date(),
      },
    ])
    toast({
      title: "Chat Cleared",
      description: "All messages have been cleared.",
    })
  }

  const exportChat = () => {
    const chatData = {
      messages,
      exportDate: new Date().toISOString(),
      totalMessages: messages.length,
    }

    const blob = new Blob([JSON.stringify(chatData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `chat-export-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: "Chat Exported",
      description: "Your chat history has been downloaded.",
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="min-h-screen relative">
      <nav className="glass-nav border-b border-cyan-500/20 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center glow-cyan">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <span className="text-lg font-semibold text-white font-sans">AI Assistant</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={exportChat}
                className="border-green-500/50 text-green-400 hover:bg-green-500/10 bg-transparent"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={clearChat}
                className="border-red-500/50 text-red-400 hover:bg-red-500/10 bg-transparent"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="px-4 sm:px-6 lg:px-8 pb-8">
        <Card className="glass-card flex flex-col glow-cyan w-full">
          <CardHeader className="border-b border-slate-700/30">
            <CardTitle className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center glow-cyan">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-white font-sans font-bold">Gemini AI Assistant</span>
                <p className="text-sm text-slate-400 font-normal">Powered by Google Gemini</p>
              </div>
            </CardTitle>
          </CardHeader>

          <CardContent className="p-6">
            <div className="space-y-6">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`flex max-w-[90%] ${message.role === "user" ? "flex-row-reverse" : "flex-row"} items-start space-x-3`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.role === "user"
                          ? "bg-gradient-to-r from-purple-400 to-pink-500 ml-3 glow-purple"
                          : "bg-gradient-to-r from-cyan-400 to-blue-500 mr-3 glow-cyan"
                      }`}
                    >
                      {message.role === "user" ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <Bot className="h-4 w-4 text-white" />
                      )}
                    </div>
                    <div
                      className={`backdrop-blur-md rounded-2xl px-6 py-4 ${
                        message.role === "user"
                          ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30"
                          : "bg-slate-800/50 border border-slate-700/50"
                      }`}
                    >
                      <p className="text-white whitespace-pre-wrap text-base leading-relaxed">{message.content}</p>
                      <p className="text-xs text-slate-400 mt-3">{message.timestamp.toLocaleTimeString()}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center glow-cyan">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="backdrop-blur-md bg-slate-800/50 border border-slate-700/50 rounded-2xl px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <Loader2 className="h-4 w-4 text-cyan-400 animate-spin" />
                        <span className="text-slate-400">Thinking...</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </CardContent>

          <div className="border-t border-slate-700/30 p-6">
            <div className="flex space-x-4">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here..."
                className="flex-1 glass-card text-white placeholder-slate-400 focus:border-cyan-400/50 focus:ring-cyan-400/20 h-12 text-base"
                disabled={isLoading}
              />
              <Button
                onClick={sendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="gradient-button shadow-lg hover:shadow-xl transition-all duration-300 h-12 px-6"
              >
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </div>
            <p className="text-xs text-slate-400 mt-2">Press Enter to send, Shift+Enter for new line</p>
          </div>
        </Card>
      </div>
    </div>
  )
}
