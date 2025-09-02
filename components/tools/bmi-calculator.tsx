"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Activity, Calculator } from "lucide-react"

export function BMICalculator() {
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [unit, setUnit] = useState("metric")
  const [result, setResult] = useState<{
    bmi: number
    category: string
    color: string
  } | null>(null)
  const { toast } = useToast()

  const calculateBMI = () => {
    const h = Number.parseFloat(height)
    const w = Number.parseFloat(weight)

    if (!h || !w || h <= 0 || w <= 0) {
      toast({
        title: "Error",
        description: "Please enter valid height and weight values.",
        variant: "destructive",
      })
      return
    }

    let bmi: number

    if (unit === "metric") {
      // Height in cm, weight in kg
      const heightInMeters = h / 100
      bmi = w / (heightInMeters * heightInMeters)
    } else {
      // Height in inches, weight in pounds
      bmi = (w / (h * h)) * 703
    }

    let category: string
    let color: string

    if (bmi < 18.5) {
      category = "Underweight"
      color = "text-blue-400"
    } else if (bmi < 25) {
      category = "Normal weight"
      color = "text-green-400"
    } else if (bmi < 30) {
      category = "Overweight"
      color = "text-yellow-400"
    } else {
      category = "Obese"
      color = "text-red-400"
    }

    setResult({
      bmi: Math.round(bmi * 10) / 10,
      category,
      color,
    })

    toast({
      title: "BMI Calculated!",
      description: `Your BMI is ${Math.round(bmi * 10) / 10} (${category})`,
    })
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Activity className="h-5 w-5" />
            <span>BMI Calculator</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Calculate your Body Mass Index and health category
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Unit System</label>
            <Select value={unit} onValueChange={setUnit}>
              <SelectTrigger className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="backdrop-blur-md bg-slate-900/90 border-slate-700/50">
                <SelectItem value="metric" className="text-white">
                  Metric (cm, kg)
                </SelectItem>
                <SelectItem value="imperial" className="text-white">
                  Imperial (inches, lbs)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Height ({unit === "metric" ? "cm" : "inches"})</label>
              <Input
                type="number"
                placeholder={unit === "metric" ? "e.g., 175" : "e.g., 69"}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Weight ({unit === "metric" ? "kg" : "lbs"})</label>
              <Input
                type="number"
                placeholder={unit === "metric" ? "e.g., 70" : "e.g., 154"}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
          </div>

          <Button onClick={calculateBMI} className="w-full bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90">
            <Calculator className="h-4 w-4 mr-2" />
            Calculate BMI
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Your BMI Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30">
              <div className="text-4xl font-bold text-white mb-2">{result.bmi}</div>
              <div className={`text-lg font-medium ${result.color}`}>{result.category}</div>
            </div>

            <div className="space-y-2 text-sm text-slate-300">
              <div className="text-white font-medium mb-2">BMI Categories:</div>
              <div className="flex justify-between">
                <span>Underweight:</span>
                <span className="text-blue-400">Below 18.5</span>
              </div>
              <div className="flex justify-between">
                <span>Normal weight:</span>
                <span className="text-green-400">18.5 - 24.9</span>
              </div>
              <div className="flex justify-between">
                <span>Overweight:</span>
                <span className="text-yellow-400">25 - 29.9</span>
              </div>
              <div className="flex justify-between">
                <span>Obese:</span>
                <span className="text-red-400">30 and above</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
