"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Copy, Type } from "lucide-react"

export function TextCaseConverter() {
  const [inputText, setInputText] = useState("")
  const [results, setResults] = useState({
    uppercase: "",
    lowercase: "",
    titleCase: "",
    camelCase: "",
    pascalCase: "",
    snakeCase: "",
    kebabCase: "",
  })

  const convertText = (text: string) => {
    const uppercase = text.toUpperCase()
    const lowercase = text.toLowerCase()
    const titleCase = text.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase())
    const camelCase = text
      .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => (index === 0 ? word.toLowerCase() : word.toUpperCase()))
      .replace(/\s+/g, "")
    const pascalCase = text.replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => word.toUpperCase()).replace(/\s+/g, "")
    const snakeCase = text
      .replace(/\W+/g, " ")
      .split(/ |\B(?=[A-Z])/)
      .map((word) => word.toLowerCase())
      .join("_")
    const kebabCase = text
      .replace(/\W+/g, " ")
      .split(/ |\B(?=[A-Z])/)
      .map((word) => word.toLowerCase())
      .join("-")

    setResults({
      uppercase,
      lowercase,
      titleCase,
      camelCase,
      pascalCase,
      snakeCase,
      kebabCase,
    })
  }

  const handleInputChange = (text: string) => {
    setInputText(text)
    convertText(text)
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="h-5 w-5" />
            Text Case Converter
          </CardTitle>
          <CardDescription>Convert text between different case formats</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Input Text</label>
            <Textarea
              placeholder="Enter your text here..."
              value={inputText}
              onChange={(e) => handleInputChange(e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          {inputText && (
            <div className="space-y-4">
              {Object.entries(results).map(([caseType, result]) => (
                <div key={caseType} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium capitalize">
                      {caseType.replace(/([A-Z])/g, " $1").trim()}
                    </label>
                    <Button size="sm" variant="outline" onClick={() => copyToClipboard(result)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="p-3 bg-gray-50 rounded border font-mono text-sm">{result || "No result"}</div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
