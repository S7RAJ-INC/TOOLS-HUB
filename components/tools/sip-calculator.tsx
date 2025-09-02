"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { TrendingUp, Calculator } from "lucide-react"

export function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState("")
  const [expectedReturn, setExpectedReturn] = useState("")
  const [timePeriod, setTimePeriod] = useState("")
  const [result, setResult] = useState<{
    maturityAmount: number
    totalInvestment: number
    totalReturns: number
  } | null>(null)
  const { toast } = useToast()

  const calculateSIP = () => {
    const p = Number.parseFloat(monthlyInvestment)
    const r = Number.parseFloat(expectedReturn) / 100 / 12 // Monthly return rate
    const n = Number.parseFloat(timePeriod) * 12 // Total months

    if (!p || !r || !n || p <= 0 || r <= 0 || n <= 0) {
      toast({
        title: "Error",
        description: "Please enter valid positive numbers for all fields.",
        variant: "destructive",
      })
      return
    }

    // SIP Formula: M = P × ({[1 + i]^n – 1} / i) × (1 + i)
    const maturityAmount = p * (((Math.pow(1 + r, n) - 1) / r) * (1 + r))
    const totalInvestment = p * n
    const totalReturns = maturityAmount - totalInvestment

    setResult({
      maturityAmount: Math.round(maturityAmount),
      totalInvestment: Math.round(totalInvestment),
      totalReturns: Math.round(totalReturns),
    })

    toast({
      title: "SIP Calculated!",
      description: `Your investment will grow to ₹${Math.round(maturityAmount).toLocaleString()}`,
    })
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <TrendingUp className="h-5 w-5" />
            <span>SIP Calculator</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Calculate returns on your Systematic Investment Plan
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Monthly Investment (₹)</label>
            <Input
              type="number"
              placeholder="e.g., 5000"
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Expected Annual Return (%)</label>
            <Input
              type="number"
              placeholder="e.g., 12"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Time Period (Years)</label>
            <Input
              type="number"
              placeholder="e.g., 10"
              value={timePeriod}
              onChange={(e) => setTimePeriod(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>

          <Button onClick={calculateSIP} className="w-full bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90">
            <Calculator className="h-4 w-4 mr-2" />
            Calculate SIP
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">SIP Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="p-4 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">₹{result.maturityAmount.toLocaleString()}</div>
                  <div className="text-sm text-slate-400">Maturity Amount</div>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Total Investment:</span>
                <span className="font-mono">₹{result.totalInvestment.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Returns:</span>
                <span className="font-mono text-green-400">₹{result.totalReturns.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-slate-700 pt-2">
                <span className="font-medium">Return Percentage:</span>
                <span className="font-mono font-medium text-green-400">
                  {((result.totalReturns / result.totalInvestment) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
