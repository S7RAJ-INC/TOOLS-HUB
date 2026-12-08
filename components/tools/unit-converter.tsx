"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { ArrowUpDown, Calculator } from "lucide-react"

const conversions = {
  length: {
    name: "Length",
    units: {
      meter: { name: "Meter", factor: 1 },
      kilometer: { name: "Kilometer", factor: 1000 },
      centimeter: { name: "Centimeter", factor: 0.01 },
      millimeter: { name: "Millimeter", factor: 0.001 },
      inch: { name: "Inch", factor: 0.0254 },
      foot: { name: "Foot", factor: 0.3048 },
      yard: { name: "Yard", factor: 0.9144 },
      mile: { name: "Mile", factor: 1609.34 },
    },
  },
  weight: {
    name: "Weight",
    units: {
      kilogram: { name: "Kilogram", factor: 1 },
      gram: { name: "Gram", factor: 0.001 },
      pound: { name: "Pound", factor: 0.453592 },
      ounce: { name: "Ounce", factor: 0.0283495 },
      ton: { name: "Ton", factor: 1000 },
    },
  },
  temperature: {
    name: "Temperature",
    units: {
      celsius: { name: "Celsius", factor: 1 },
      fahrenheit: { name: "Fahrenheit", factor: 1 },
      kelvin: { name: "Kelvin", factor: 1 },
    },
  },
  volume: {
    name: "Volume",
    units: {
      liter: { name: "Liter", factor: 1 },
      milliliter: { name: "Milliliter", factor: 0.001 },
      gallon: { name: "Gallon (US)", factor: 3.78541 },
      quart: { name: "Quart", factor: 0.946353 },
      pint: { name: "Pint", factor: 0.473176 },
      cup: { name: "Cup", factor: 0.236588 },
      fluid_ounce: { name: "Fluid Ounce", factor: 0.0295735 },
      cubic_meter: { name: "Cubic Meter", factor: 1000 },
      cubic_foot: { name: "Cubic Foot", factor: 28.3168 },
      cubic_inch: { name: "Cubic Inch", factor: 0.0163871 },
    },
  },
  speed: {
    name: "Speed",
    units: {
      meter_per_second: { name: "m/s", factor: 1 },
      kilometer_per_hour: { name: "km/h", factor: 0.277778 },
      mile_per_hour: { name: "mph", factor: 0.44704 },
      knot: { name: "Knot", factor: 0.514444 },
      foot_per_second: { name: "ft/s", factor: 0.3048 },
    },
  },
  area: {
    name: "Area",
    units: {
      square_meter: { name: "Square Meter", factor: 1 },
      square_kilometer: { name: "Square Kilometer", factor: 1000000 },
      square_foot: { name: "Square Foot", factor: 0.092903 },
      square_inch: { name: "Square Inch", factor: 0.00064516 },
      square_yard: { name: "Square Yard", factor: 0.836127 },
      acre: { name: "Acre", factor: 4046.86 },
      hectare: { name: "Hectare", factor: 10000 },
      square_mile: { name: "Square Mile", factor: 2589988.11 },
    },
  },
  data_storage: {
    name: "Data Storage",
    units: {
      byte: { name: "Byte", factor: 1 },
      kilobyte: { name: "Kilobyte", factor: 1024 },
      megabyte: { name: "Megabyte", factor: 1048576 },
      gigabyte: { name: "Gigabyte", factor: 1073741824 },
      terabyte: { name: "Terabyte", factor: 1099511627776 },
      bit: { name: "Bit", factor: 0.125 },
      kilobit: { name: "Kilobit", factor: 128 },
      megabit: { name: "Megabit", factor: 131072 },
      gigabit: { name: "Gigabit", factor: 134217728 },
    },
  },
}

export function UnitConverter() {
  const [category, setCategory] = useState("length")
  const [fromUnit, setFromUnit] = useState("")
  const [toUnit, setToUnit] = useState("")
  const [inputValue, setInputValue] = useState("")
  const [result, setResult] = useState("")
  const { toast } = useToast()

  const convertTemperature = (value: number, from: string, to: string) => {
    let celsius = value

    // Convert to Celsius first
    if (from === "fahrenheit") {
      celsius = ((value - 32) * 5) / 9
    } else if (from === "kelvin") {
      celsius = value - 273.15
    }

    // Convert from Celsius to target
    if (to === "fahrenheit") {
      return (celsius * 9) / 5 + 32
    } else if (to === "kelvin") {
      return celsius + 273.15
    }

    return celsius
  }

  const convert = () => {
    const value = Number.parseFloat(inputValue)

    if (isNaN(value)) {
      toast({
        title: "Error",
        description: "Please enter a valid number.",
        variant: "destructive",
      })
      return
    }

    if (!fromUnit || !toUnit) {
      toast({
        title: "Error",
        description: "Please select both units.",
        variant: "destructive",
      })
      return
    }

    let convertedValue: number

    if (category === "temperature") {
      convertedValue = convertTemperature(value, fromUnit, toUnit)
    } else {
      const categoryData = conversions[category as keyof typeof conversions]
      const units = categoryData.units as Record<string, { name: string; factor: number }>
      const fromFactor = units[fromUnit]?.factor ?? 1
      const toFactor = units[toUnit]?.factor ?? 1

      // Convert to base unit, then to target unit
      const baseValue = value * fromFactor
      convertedValue = baseValue / toFactor
    }

    setResult(convertedValue.toFixed(6).replace(/\.?0+$/, ""))

    toast({
      title: "Converted!",
      description: `${value} ${fromUnit} = ${convertedValue.toFixed(2)} ${toUnit}`,
    })
  }

  const swapUnits = () => {
    const temp = fromUnit
    setFromUnit(toUnit)
    setToUnit(temp)
    if (result && inputValue) {
      setInputValue(result)
      setResult(inputValue)
    }
  }

  const currentCategory = conversions[category as keyof typeof conversions]

  return (
    <div className="space-y-6">
      <Card className="">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Calculator className="h-5 w-5" />
            <span>Unit Converter</span>
          </CardTitle>
          <CardDescription className="text-slate-400">Convert between different units of measurement</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Category</label>
            <Select
              value={category}
              onValueChange={(value) => {
                setCategory(value)
                setFromUnit("")
                setToUnit("")
                setResult("")
              }}
            >
              <SelectTrigger className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="backdrop-blur-md bg-slate-900/90 border-slate-700/50">
                {Object.entries(conversions).map(([key, cat]) => (
                  <SelectItem key={key} value={key} className="text-white">
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Value</label>
            <Input
              type="number"
              placeholder="Enter value to convert"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">From</label>
              <Select value={fromUnit} onValueChange={setFromUnit}>
                <SelectTrigger className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white">
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-md bg-slate-900/90 border-slate-700/50">
                  {Object.entries(currentCategory.units).map(([key, unit]) => (
                    <SelectItem key={key} value={key} className="text-white">
                      {unit.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">To</label>
              <Select value={toUnit} onValueChange={setToUnit}>
                <SelectTrigger className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white">
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-md bg-slate-900/90 border-slate-700/50">
                  {Object.entries(currentCategory.units).map(([key, unit]) => (
                    <SelectItem key={key} value={key} className="text-white">
                      {unit.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={convert} className="flex-1 bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90">
              <Calculator className="h-4 w-4 mr-2" />
              Convert
            </Button>
            <Button
              onClick={swapUnits}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
              disabled={!fromUnit || !toUnit}
            >
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card className="">
          <CardHeader>
            <CardTitle className="text-white">Result</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30">
              <div className="text-3xl font-bold text-white mb-2">{result}</div>
              <div className="text-slate-400">
                {(currentCategory.units as Record<string, { name: string; factor: number }>)[toUnit]?.name}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
