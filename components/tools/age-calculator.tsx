"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Calendar, Calculator } from "lucide-react"

export function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("")
  const [result, setResult] = useState<{
    years: number
    months: number
    days: number
    totalDays: number
    totalHours: number
    totalMinutes: number
  } | null>(null)
  const { toast } = useToast()

  const calculateAge = () => {
    if (!birthDate) {
      toast({
        title: "Error",
        description: "Please select your birth date.",
        variant: "destructive",
      })
      return
    }

    const birth = new Date(birthDate)
    const today = new Date()

    if (birth > today) {
      toast({
        title: "Error",
        description: "Birth date cannot be in the future.",
        variant: "destructive",
      })
      return
    }

    let years = today.getFullYear() - birth.getFullYear()
    let months = today.getMonth() - birth.getMonth()
    let days = today.getDate() - birth.getDate()

    if (days < 0) {
      months--
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      days += lastMonth.getDate()
    }

    if (months < 0) {
      years--
      months += 12
    }

    const totalDays = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24))
    const totalHours = totalDays * 24
    const totalMinutes = totalHours * 60

    setResult({
      years,
      months,
      days,
      totalDays,
      totalHours,
      totalMinutes,
    })

    toast({
      title: "Age Calculated!",
      description: `You are ${years} years, ${months} months, and ${days} days old.`,
    })
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Calendar className="h-5 w-5" />
            <span>Age Calculator</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Calculate your exact age in years, months, and days
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Birth Date</label>
            <Input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>

          <Button onClick={calculateAge} className="w-full bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90">
            <Calculator className="h-4 w-4 mr-2" />
            Calculate Age
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Your Age</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30">
                <div className="text-2xl font-bold text-white">{result.years}</div>
                <div className="text-sm text-slate-400">Years</div>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30">
                <div className="text-2xl font-bold text-white">{result.months}</div>
                <div className="text-sm text-slate-400">Months</div>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30">
                <div className="text-2xl font-bold text-white">{result.days}</div>
                <div className="text-sm text-slate-400">Days</div>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Total Days:</span>
                <span className="font-mono">{result.totalDays.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Hours:</span>
                <span className="font-mono">{result.totalHours.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Minutes:</span>
                <span className="font-mono">{result.totalMinutes.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
