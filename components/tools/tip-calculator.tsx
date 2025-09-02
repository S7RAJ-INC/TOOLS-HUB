"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { DollarSign, Calculator } from "lucide-react"

export function TipCalculator() {
  const [billAmount, setBillAmount] = useState("")
  const [tipPercentage, setTipPercentage] = useState("15")
  const [numberOfPeople, setNumberOfPeople] = useState("1")
  const [result, setResult] = useState<{
    tipAmount: number
    totalAmount: number
    perPerson: number
    tipPerPerson: number
  } | null>(null)

  const calculateTip = () => {
    const bill = Number.parseFloat(billAmount)
    const tip = Number.parseFloat(tipPercentage)
    const people = Number.parseInt(numberOfPeople)

    if (!bill || !tip || !people || bill <= 0 || tip < 0 || people <= 0) return

    const tipAmount = (bill * tip) / 100
    const totalAmount = bill + tipAmount
    const perPerson = totalAmount / people
    const tipPerPerson = tipAmount / people

    setResult({
      tipAmount: Math.round(tipAmount * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
      perPerson: Math.round(perPerson * 100) / 100,
      tipPerPerson: Math.round(tipPerPerson * 100) / 100,
    })
  }

  const quickTipSelect = (percentage: number) => {
    setTipPercentage(percentage.toString())
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Tip Calculator
          </CardTitle>
          <CardDescription>Calculate tips and split bills among multiple people</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Bill Amount ($)</label>
            <Input
              type="number"
              placeholder="0.00"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Tip Percentage (%)</label>
            <Input
              type="number"
              placeholder="15"
              value={tipPercentage}
              onChange={(e) => setTipPercentage(e.target.value)}
            />
            <div className="flex gap-2">
              {[10, 15, 18, 20, 25].map((percentage) => (
                <Button
                  key={percentage}
                  size="sm"
                  variant="outline"
                  onClick={() => quickTipSelect(percentage)}
                  className={tipPercentage === percentage.toString() ? "bg-blue-100" : ""}
                >
                  {percentage}%
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Number of People</label>
            <Input
              type="number"
              min="1"
              placeholder="1"
              value={numberOfPeople}
              onChange={(e) => setNumberOfPeople(e.target.value)}
            />
          </div>

          <Button onClick={calculateTip} className="w-full">
            <Calculator className="h-4 w-4 mr-2" />
            Calculate Tip
          </Button>

          {result && (
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-white rounded border">
                  <div className="text-2xl font-bold text-green-600">${result.tipAmount}</div>
                  <div className="text-sm text-gray-600">Tip Amount</div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="text-2xl font-bold text-blue-600">${result.totalAmount}</div>
                  <div className="text-sm text-gray-600">Total Amount</div>
                </div>
              </div>

              {Number.parseInt(numberOfPeople) > 1 && (
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-white rounded border">
                    <div className="text-xl font-bold text-purple-600">${result.perPerson}</div>
                    <div className="text-sm text-gray-600">Per Person</div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="text-xl font-bold text-orange-600">${result.tipPerPerson}</div>
                    <div className="text-sm text-gray-600">Tip Per Person</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
