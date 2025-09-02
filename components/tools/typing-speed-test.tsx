"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Keyboard, RotateCcw, Trophy } from "lucide-react"

const sampleTexts = [
  "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet at least once.",
  "Technology has revolutionized the way we communicate, work, and live our daily lives in the modern world.",
  "Practice makes perfect when it comes to improving your typing speed and accuracy over time.",
  "Artificial intelligence and machine learning are transforming industries across the globe at an unprecedented pace.",
]

export function TypingSpeedTest() {
  const [currentText, setCurrentText] = useState("")
  const [userInput, setUserInput] = useState("")
  const [startTime, setStartTime] = useState<number | null>(null)
  const [endTime, setEndTime] = useState<number | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [isCompleted, setIsCompleted] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    setCurrentText(sampleTexts[Math.floor(Math.random() * sampleTexts.length)])
  }, [])

  useEffect(() => {
    if (userInput.length === 1 && !startTime) {
      setStartTime(Date.now())
      setIsActive(true)
    }

    if (userInput === currentText && !isCompleted) {
      setEndTime(Date.now())
      setIsActive(false)
      setIsCompleted(true)
      calculateResults()
    }

    if (userInput.length > 0) {
      calculateAccuracy()
    }
  }, [userInput, currentText, startTime, isCompleted])

  const calculateResults = () => {
    if (startTime) {
      const timeInMinutes = (Date.now() - startTime) / 60000
      const wordsTyped = currentText.split(" ").length
      const calculatedWpm = Math.round(wordsTyped / timeInMinutes)
      setWpm(calculatedWpm)
    }
  }

  const calculateAccuracy = () => {
    let correct = 0
    const minLength = Math.min(userInput.length, currentText.length)

    for (let i = 0; i < minLength; i++) {
      if (userInput[i] === currentText[i]) {
        correct++
      }
    }

    const calculatedAccuracy = minLength > 0 ? Math.round((correct / minLength) * 100) : 100
    setAccuracy(calculatedAccuracy)
  }

  const resetTest = () => {
    setUserInput("")
    setStartTime(null)
    setEndTime(null)
    setIsActive(false)
    setWpm(0)
    setAccuracy(100)
    setIsCompleted(false)
    setCurrentText(sampleTexts[Math.floor(Math.random() * sampleTexts.length)])
    inputRef.current?.focus()
  }

  const getCharacterClass = (index: number) => {
    if (index >= userInput.length) return "text-slate-400"
    if (userInput[index] === currentText[index]) return "text-green-400 bg-green-400/20"
    return "text-red-400 bg-red-400/20"
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-xl bg-slate-900/40 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Keyboard className="h-5 w-5 text-lime-400" />
            Typing Speed Test
          </CardTitle>
          <CardDescription className="text-slate-400">Test your typing speed (WPM) and accuracy</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="text-2xl font-bold text-lime-400">{wpm}</div>
              <div className="text-sm text-slate-400">WPM</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">{accuracy}%</div>
              <div className="text-sm text-slate-400">Accuracy</div>
            </div>
          </div>

          {/* Text Display */}
          <div className="p-4 bg-slate-800/30 rounded-lg border border-slate-600">
            <div className="text-lg leading-relaxed font-mono">
              {currentText.split("").map((char, index) => (
                <span key={index} className={getCharacterClass(index)}>
                  {char}
                </span>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <textarea
            ref={inputRef}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Start typing here..."
            disabled={isCompleted}
            className="w-full h-32 p-4 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 resize-none focus:border-lime-400/50 focus:outline-none"
          />

          {/* Results */}
          {isCompleted && (
            <div className="p-4 bg-gradient-to-r from-lime-400/20 to-green-500/20 rounded-lg border border-lime-400/30">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="h-5 w-5 text-lime-400" />
                <span className="text-lime-400 font-semibold">Test Completed!</span>
              </div>
              <p className="text-slate-300">
                You typed at <span className="text-lime-400 font-bold">{wpm} WPM</span> with{" "}
                <span className="text-blue-400 font-bold">{accuracy}% accuracy</span>
              </p>
            </div>
          )}

          {/* Reset Button */}
          <Button onClick={resetTest} className="w-full bg-gradient-to-r from-lime-400 to-green-500 hover:opacity-90">
            <RotateCcw className="h-4 w-4 mr-2" />
            {isCompleted ? "Try Again" : "Reset Test"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
