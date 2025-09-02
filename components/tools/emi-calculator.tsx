"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Calculator, DollarSign } from "lucide-react"

export function EMICalculator() {
  const [principal, setPrincipal] = useState("")
  const [rate, setRate] = useState("")
  const [tenure, setTenure] = useState("")
  const [result, setResult] = useState<{
    emi: number
    totalAmount: number
    totalInterest: number
  } | null>(null)
  const { toast } = useToast()

  const calculateEMI = () => {
    const p = Number.parseFloat(principal)
    const r = Number.parseFloat(rate) / 100 / 12 // Monthly interest rate
    const n = Number.parseFloat(tenure) * 12 // Total months

    if (!p || !r || !n || p <= 0 || r <= 0 || n <= 0) {
      toast({
        title: "Error",
        description: "Please enter valid positive numbers for all fields.",
        variant: "destructive",
      })
      return
    }

    // EMI = [P x R x (1+R)^N] / [(1+R)^N-1]
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const totalAmount = emi * n
    const totalInterest = totalAmount - p

    setResult({
      emi: Math.round(emi),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest),
    })

    toast({
      title: "EMI Calculated!",
      description: `Your monthly EMI is ₹${Math.round(emi).toLocaleString()}`,
    })
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <DollarSign className="h-5 w-5" />
            <span>EMI Calculator</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Calculate your Equated Monthly Installment for loans
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Loan Amount (₹)</label>
            <Input
              type="number"
              placeholder="e.g., 500000"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Interest Rate (% per annum)</label>
            <Input
              type="number"
              placeholder="e.g., 8.5"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Loan Tenure (Years)</label>
            <Input
              type="number"
              placeholder="e.g., 20"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>

          <Button onClick={calculateEMI} className="w-full bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90">
            <Calculator className="h-4 w-4 mr-2" />
            Calculate EMI
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">EMI Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="p-4 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">₹{result.emi.toLocaleString()}</div>
                  <div className="text-sm text-slate-400">Monthly EMI</div>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Principal Amount:</span>
                <span className="font-mono">₹{Number.parseFloat(principal).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Interest:</span>
                <span className="font-mono">₹{result.totalInterest.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-slate-700 pt-2">
                <span className="font-medium">Total Amount:</span>
                <span className="font-mono font-medium">₹{result.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
