"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Clock, Play, Pause, Square, RotateCcw } from "lucide-react"

export function TimerStopwatch() {
  const [mode, setMode] = useState<"timer" | "stopwatch">("timer")
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [timerMinutes, setTimerMinutes] = useState("")
  const [timerSeconds, setTimerSeconds] = useState("")
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => {
          if (mode === "timer") {
            if (prevTime <= 1) {
              setIsRunning(false)
              toast({
                title: "Time's Up!",
                description: "Timer has finished.",
              })
              return 0
            }
            return prevTime - 1
          } else {
            return prevTime + 1
          }
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, mode, toast])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const startTimer = () => {
    const minutes = Number.parseInt(timerMinutes) || 0
    const seconds = Number.parseInt(timerSeconds) || 0
    const totalSeconds = minutes * 60 + seconds

    if (totalSeconds <= 0) {
      toast({
        title: "Error",
        description: "Please set a valid time for the timer.",
        variant: "destructive",
      })
      return
    }

    setTime(totalSeconds)
    setIsRunning(true)
  }

  const startStopwatch = () => {
    setIsRunning(true)
  }

  const pause = () => {
    setIsRunning(false)
  }

  const stop = () => {
    setIsRunning(false)
    setTime(0)
  }

  const reset = () => {
    setIsRunning(false)
    setTime(0)
    setTimerMinutes("")
    setTimerSeconds("")
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Clock className="h-5 w-5" />
            <span>Timer / Stopwatch</span>
          </CardTitle>
          <CardDescription className="text-slate-400">Use as a countdown timer or stopwatch</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-center space-x-2">
            <Button
              onClick={() => {
                setMode("timer")
                reset()
              }}
              variant={mode === "timer" ? "default" : "outline"}
              className={
                mode === "timer"
                  ? "bg-gradient-to-r from-blue-400 to-cyan-500"
                  : "border-slate-600 text-slate-300 hover:text-white"
              }
            >
              Timer
            </Button>
            <Button
              onClick={() => {
                setMode("stopwatch")
                reset()
              }}
              variant={mode === "stopwatch" ? "default" : "outline"}
              className={
                mode === "stopwatch"
                  ? "bg-gradient-to-r from-blue-400 to-cyan-500"
                  : "border-slate-600 text-slate-300 hover:text-white"
              }
            >
              Stopwatch
            </Button>
          </div>

          <div className="text-center">
            <div className="text-6xl font-mono font-bold text-white mb-4">{formatTime(time)}</div>
          </div>

          {mode === "timer" && !isRunning && time === 0 && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Minutes</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={timerMinutes}
                  onChange={(e) => setTimerMinutes(e.target.value)}
                  className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white text-center"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Seconds</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={timerSeconds}
                  onChange={(e) => setTimerSeconds(e.target.value)}
                  className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white text-center"
                />
              </div>
            </div>
          )}

          <div className="flex justify-center space-x-2">
            {!isRunning ? (
              <Button
                onClick={mode === "timer" ? startTimer : startStopwatch}
                className="bg-gradient-to-r from-green-400 to-emerald-500 hover:opacity-90"
              >
                <Play className="h-4 w-4 mr-2" />
                Start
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

            <Button
              onClick={reset}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
