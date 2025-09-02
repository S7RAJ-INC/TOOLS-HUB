"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, Percent } from "lucide-react"

export function PercentageCalculator() {
  const [basicValue, setBasicValue] = useState("")
  const [basicTotal, setBasicTotal] = useState("")
  const [basicResult, setBasicResult] = useState<number | null>(null)

  const [increaseOriginal, setIncreaseOriginal] = useState("")
  const [increasePercent, setIncreasePercent] = useState("")
  const [increaseResult, setIncreaseResult] = useState<number | null>(null)

  const [changeOld, setChangeOld] = useState("")
  const [changeNew, setChangeNew] = useState("")
  const [changeResult, setChangeResult] = useState<number | null>(null)

  const calculateBasicPercentage = () => {
    const value = Number.parseFloat(basicValue)
    const total = Number.parseFloat(basicTotal)
    if (!isNaN(value) && !isNaN(total) && total !== 0) {
      setBasicResult((value / total) * 100)
    }
  }

  const calculateIncrease = () => {
    const original = Number.parseFloat(increaseOriginal)
    const percent = Number.parseFloat(increasePercent)
    if (!isNaN(original) && !isNaN(percent)) {
      setIncreaseResult(original + (original * percent) / 100)
    }
  }

  const calculatePercentageChange = () => {
    const oldValue = Number.parseFloat(changeOld)
    const newValue = Number.parseFloat(changeNew)
    if (!isNaN(oldValue) && !isNaN(newValue) && oldValue !== 0) {
      setChangeResult(((newValue - oldValue) / oldValue) * 100)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Percent className="h-5 w-5" />
            Percentage Calculator
          </CardTitle>
          <CardDescription>Calculate percentages, increases, and percentage changes</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic">Basic %</TabsTrigger>
              <TabsTrigger value="increase">% Increase</TabsTrigger>
              <TabsTrigger value="change">% Change</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="space-y-4">
                <h3 className="font-medium">What is X% of Y?</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="basic-value">Value</Label>
                    <Input
                      id="basic-value"
                      type="number"
                      placeholder="Enter value"
                      value={basicValue}
                      onChange={(e) => setBasicValue(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="basic-total">Total</Label>
                    <Input
                      id="basic-total"
                      type="number"
                      placeholder="Enter total"
                      value={basicTotal}
                      onChange={(e) => setBasicTotal(e.target.value)}
                    />
                  </div>
                </div>
                <Button onClick={calculateBasicPercentage} className="w-full">
                  <Calculator className="h-4 w-4 mr-2" />
                  Calculate Percentage
                </Button>
                {basicResult !== null && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-lg font-semibold text-blue-700">
                      {basicValue} is {basicResult.toFixed(2)}% of {basicTotal}
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="increase" className="space-y-4">
              <div className="space-y-4">
                <h3 className="font-medium">Increase by Percentage</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="increase-original">Original Value</Label>
                    <Input
                      id="increase-original"
                      type="number"
                      placeholder="Enter original value"
                      value={increaseOriginal}
                      onChange={(e) => setIncreaseOriginal(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="increase-percent">Increase %</Label>
                    <Input
                      id="increase-percent"
                      type="number"
                      placeholder="Enter percentage"
                      value={increasePercent}
                      onChange={(e) => setIncreasePercent(e.target.value)}
                    />
                  </div>
                </div>
                <Button onClick={calculateIncrease} className="w-full">
                  <Calculator className="h-4 w-4 mr-2" />
                  Calculate Increase
                </Button>
                {increaseResult !== null && (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-lg font-semibold text-green-700">
                      {increaseOriginal} increased by {increasePercent}% = {increaseResult.toFixed(2)}
                    </p>
                    <p className="text-sm text-green-600">
                      Increase amount: {(increaseResult - Number.parseFloat(increaseOriginal)).toFixed(2)}
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="change" className="space-y-4">
              <div className="space-y-4">
                <h3 className="font-medium">Percentage Change</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="change-old">Old Value</Label>
                    <Input
                      id="change-old"
                      type="number"
                      placeholder="Enter old value"
                      value={changeOld}
                      onChange={(e) => setChangeOld(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="change-new">New Value</Label>
                    <Input
                      id="change-new"
                      type="number"
                      placeholder="Enter new value"
                      value={changeNew}
                      onChange={(e) => setChangeNew(e.target.value)}
                    />
                  </div>
                </div>
                <Button onClick={calculatePercentageChange} className="w-full">
                  <Calculator className="h-4 w-4 mr-2" />
                  Calculate Change
                </Button>
                {changeResult !== null && (
                  <div className={`p-4 rounded-lg ${changeResult >= 0 ? "bg-green-50" : "bg-red-50"}`}>
                    <p className={`text-lg font-semibold ${changeResult >= 0 ? "text-green-700" : "text-red-700"}`}>
                      {changeResult >= 0 ? "Increase" : "Decrease"}: {Math.abs(changeResult).toFixed(2)}%
                    </p>
                    <p className={`text-sm ${changeResult >= 0 ? "text-green-600" : "text-red-600"}`}>
                      From {changeOld} to {changeNew}
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
