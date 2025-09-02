"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calculator, TrendingUp } from "lucide-react"

export function CompoundInterestCalculatorTool() {
  const [principal, setPrincipal] = useState("")
  const [rate, setRate] = useState("")
  const [time, setTime] = useState("")
  const [frequency, setFrequency] = useState("12")
  const [result, setResult] = useState<{
    finalAmount: number
    totalInterest: number
    yearlyBreakdown: Array<{ year: number; amount: number; interest: number }>
  } | null>(null)

  const calculateCompoundInterest = () => {
    const p = Number.parseFloat(principal)
    const r = Number.parseFloat(rate) / 100
    const t = Number.parseFloat(time)
    const n = Number.parseInt(frequency)

    if (isNaN(p) || isNaN(r) || isNaN(t) || p <= 0 || r < 0 || t <= 0) {
      return
    }

    // Compound Interest Formula: A = P(1 + r/n)^(nt)
    const finalAmount = p * Math.pow(1 + r / n, n * t)
    const totalInterest = finalAmount - p

    // Calculate yearly breakdown
    const yearlyBreakdown = []
    for (let year = 1; year <= t; year++) {
      const yearAmount = p * Math.pow(1 + r / n, n * year)
      const yearInterest = yearAmount - p
      yearlyBreakdown.push({
        year,
        amount: yearAmount,
        interest: yearInterest,
      })
    }

    setResult({
      finalAmount,
      totalInterest,
      yearlyBreakdown,
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Compound Interest Calculator
          </CardTitle>
          <CardDescription>Calculate compound interest with detailed yearly breakdown</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="principal">Principal Amount ($)</Label>
              <Input
                id="principal"
                type="number"
                placeholder="10000"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="rate">Annual Interest Rate (%)</Label>
              <Input
                id="rate"
                type="number"
                step="0.01"
                placeholder="5.5"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="time">Time Period (Years)</Label>
              <Input id="time" type="number" placeholder="10" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="frequency">Compounding Frequency</Label>
              <Select value={frequency} onValueChange={setFrequency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Annually</SelectItem>
                  <SelectItem value="2">Semi-annually</SelectItem>
                  <SelectItem value="4">Quarterly</SelectItem>
                  <SelectItem value="12">Monthly</SelectItem>
                  <SelectItem value="365">Daily</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={calculateCompoundInterest} className="w-full">
            <TrendingUp className="h-4 w-4 mr-2" />
            Calculate Compound Interest
          </Button>
        </CardContent>
      </Card>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Results Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Principal:</span>
                  <span className="font-medium">{formatCurrency(Number.parseFloat(principal))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Interest:</span>
                  <span className="font-medium text-green-600">{formatCurrency(result.totalInterest)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Final Amount:</span>
                  <span className="text-blue-600">{formatCurrency(result.finalAmount)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Yearly Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {result.yearlyBreakdown.map((year) => (
                  <div key={year.year} className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Year {year.year}</span>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(year.amount)}</div>
                      <div className="text-sm text-muted-foreground">Interest: {formatCurrency(year.interest)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
