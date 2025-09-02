"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { QrCode, Download, Wifi, Phone, Mail, MapPin, User, MessageSquare, Globe, Type } from "lucide-react"

type QRType = "text" | "url" | "email" | "phone" | "sms" | "wifi" | "vcard" | "location" | "whatsapp" | "instagram"

interface QRData {
  text: string
  url: string
  email: string
  emailSubject: string
  emailBody: string
  phone: string
  smsNumber: string
  smsMessage: string
  wifiSSID: string
  wifiPassword: string
  wifiSecurity: string
  vcardName: string
  vcardPhone: string
  vcardEmail: string
  vcardOrg: string
  latitude: string
  longitude: string
  whatsappNumber: string
  whatsappMessage: string
  instagramUsername: string
}

export function QRGenerator() {
  const [qrType, setQrType] = useState<QRType>("text")
  const [qrData, setQrData] = useState<QRData>({
    text: "",
    url: "",
    email: "",
    emailSubject: "",
    emailBody: "",
    phone: "",
    smsNumber: "",
    smsMessage: "",
    wifiSSID: "",
    wifiPassword: "",
    wifiSecurity: "WPA",
    vcardName: "",
    vcardPhone: "",
    vcardEmail: "",
    vcardOrg: "",
    latitude: "",
    longitude: "",
    whatsappNumber: "",
    whatsappMessage: "",
    instagramUsername: "",
  })
  const [qrCode, setQrCode] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const { toast } = useToast()

  const generateQRData = (): string => {
    switch (qrType) {
      case "text":
        return qrData.text
      case "url":
        return qrData.url.startsWith("http") ? qrData.url : `https://${qrData.url}`
      case "email":
        return `mailto:${qrData.email}?subject=${encodeURIComponent(qrData.emailSubject)}&body=${encodeURIComponent(qrData.emailBody)}`
      case "phone":
        return `tel:${qrData.phone}`
      case "sms":
        return `sms:${qrData.smsNumber}?body=${encodeURIComponent(qrData.smsMessage)}`
      case "wifi":
        return `WIFI:T:${qrData.wifiSecurity};S:${qrData.wifiSSID};P:${qrData.wifiPassword};;`
      case "vcard":
        return `BEGIN:VCARD\nVERSION:3.0\nFN:${qrData.vcardName}\nTEL:${qrData.vcardPhone}\nEMAIL:${qrData.vcardEmail}\nORG:${qrData.vcardOrg}\nEND:VCARD`
      case "location":
        return `geo:${qrData.latitude},${qrData.longitude}`
      case "whatsapp":
        return `https://wa.me/${qrData.whatsappNumber}?text=${encodeURIComponent(qrData.whatsappMessage)}`
      case "instagram":
        return `https://instagram.com/${qrData.instagramUsername}`
      default:
        return ""
    }
  }

  const generateQR = async () => {
    const data = generateQRData()
    if (!data.trim()) {
      toast({
        title: "Error",
        description: "Please fill in the required fields to generate QR code.",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)

    try {
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(data)}&format=png&ecc=M&margin=1`

      const response = await fetch(qrApiUrl)
      if (!response.ok) {
        throw new Error("Failed to generate QR code")
      }

      const blob = await response.blob()
      const qrDataUrl = URL.createObjectURL(blob)
      setQrCode(qrDataUrl)

      toast({
        title: "Success!",
        description: `${qrType.toUpperCase()} QR code generated successfully and ready to scan.`,
      })
    } catch (error) {
      console.error("QR Generation Error:", error)
      toast({
        title: "Error",
        description: "Failed to generate QR code. Please check your internet connection and try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadQR = async () => {
    if (!qrCode) return

    try {
      const response = await fetch(qrCode)
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)

      const link = document.createElement("a")
      link.download = `qr-code-${qrType}-${Date.now()}.png`
      link.href = url
      link.click()

      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Download error:", error)
      toast({
        title: "Error",
        description: "Failed to download QR code.",
        variant: "destructive",
      })
    }
  }

  const updateQRData = (field: keyof QRData, value: string) => {
    setQrData((prev) => ({ ...prev, [field]: value }))
  }

  const renderQRForm = () => {
    switch (qrType) {
      case "text":
        return (
          <div className="space-y-2">
            <Label className="text-white">Text Content</Label>
            <Textarea
              placeholder="Enter any text to encode..."
              value={qrData.text}
              onChange={(e) => updateQRData("text", e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white min-h-[100px]"
            />
          </div>
        )

      case "url":
        return (
          <div className="space-y-2">
            <Label className="text-white">Website URL</Label>
            <Input
              placeholder="example.com or https://example.com"
              value={qrData.url}
              onChange={(e) => updateQRData("url", e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>
        )

      case "email":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white">Email Address</Label>
              <Input
                placeholder="recipient@example.com"
                value={qrData.email}
                onChange={(e) => updateQRData("email", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Subject (Optional)</Label>
              <Input
                placeholder="Email subject"
                value={qrData.emailSubject}
                onChange={(e) => updateQRData("emailSubject", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Message (Optional)</Label>
              <Textarea
                placeholder="Email message"
                value={qrData.emailBody}
                onChange={(e) => updateQRData("emailBody", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
          </div>
        )

      case "phone":
        return (
          <div className="space-y-2">
            <Label className="text-white">Phone Number</Label>
            <Input
              placeholder="+1234567890"
              value={qrData.phone}
              onChange={(e) => updateQRData("phone", e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>
        )

      case "sms":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white">Phone Number</Label>
              <Input
                placeholder="+1234567890"
                value={qrData.smsNumber}
                onChange={(e) => updateQRData("smsNumber", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Message</Label>
              <Textarea
                placeholder="SMS message"
                value={qrData.smsMessage}
                onChange={(e) => updateQRData("smsMessage", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
          </div>
        )

      case "wifi":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white">Network Name (SSID)</Label>
              <Input
                placeholder="WiFi Network Name"
                value={qrData.wifiSSID}
                onChange={(e) => updateQRData("wifiSSID", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Password</Label>
              <Input
                placeholder="WiFi Password"
                type="password"
                value={qrData.wifiPassword}
                onChange={(e) => updateQRData("wifiPassword", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Security Type</Label>
              <Select value={qrData.wifiSecurity} onValueChange={(value) => updateQRData("wifiSecurity", value)}>
                <SelectTrigger className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-700">
                  <SelectItem value="WPA">WPA/WPA2</SelectItem>
                  <SelectItem value="WEP">WEP</SelectItem>
                  <SelectItem value="nopass">Open Network</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      case "vcard":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white">Full Name</Label>
              <Input
                placeholder="John Doe"
                value={qrData.vcardName}
                onChange={(e) => updateQRData("vcardName", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Phone Number</Label>
              <Input
                placeholder="+1234567890"
                value={qrData.vcardPhone}
                onChange={(e) => updateQRData("vcardPhone", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Email</Label>
              <Input
                placeholder="john@example.com"
                value={qrData.vcardEmail}
                onChange={(e) => updateQRData("vcardEmail", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Organization (Optional)</Label>
              <Input
                placeholder="Company Name"
                value={qrData.vcardOrg}
                onChange={(e) => updateQRData("vcardOrg", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
          </div>
        )

      case "location":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white">Latitude</Label>
              <Input
                placeholder="40.7128"
                value={qrData.latitude}
                onChange={(e) => updateQRData("latitude", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Longitude</Label>
              <Input
                placeholder="-74.0060"
                value={qrData.longitude}
                onChange={(e) => updateQRData("longitude", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
          </div>
        )

      case "whatsapp":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white">WhatsApp Number</Label>
              <Input
                placeholder="1234567890 (without +)"
                value={qrData.whatsappNumber}
                onChange={(e) => updateQRData("whatsappNumber", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white">Pre-filled Message (Optional)</Label>
              <Textarea
                placeholder="Hello! I found your contact via QR code."
                value={qrData.whatsappMessage}
                onChange={(e) => updateQRData("whatsappMessage", e.target.value)}
                className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
              />
            </div>
          </div>
        )

      case "instagram":
        return (
          <div className="space-y-2">
            <Label className="text-white">Instagram Username</Label>
            <Input
              placeholder="username (without @)"
              value={qrData.instagramUsername}
              onChange={(e) => updateQRData("instagramUsername", e.target.value)}
              className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white"
            />
          </div>
        )

      default:
        return null
    }
  }

  const qrTypeOptions = [
    { value: "text", label: "Plain Text", icon: Type },
    { value: "url", label: "Website URL", icon: Globe },
    { value: "email", label: "Email", icon: Mail },
    { value: "phone", label: "Phone Number", icon: Phone },
    { value: "sms", label: "SMS Message", icon: MessageSquare },
    { value: "wifi", label: "WiFi Network", icon: Wifi },
    { value: "vcard", label: "Contact Card", icon: User },
    { value: "location", label: "GPS Location", icon: MapPin },
    { value: "whatsapp", label: "WhatsApp", icon: MessageSquare },
    { value: "instagram", label: "Instagram", icon: User },
  ]

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <QrCode className="h-5 w-5" />
            <span>Modern QR Code Generator</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            Generate scannable QR codes compatible with all modern devices
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label className="text-white">QR Code Type</Label>
            <Select value={qrType} onValueChange={(value: QRType) => setQrType(value)}>
              <SelectTrigger className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-700">
                {qrTypeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="text-white hover:bg-slate-800">
                    <div className="flex items-center space-x-2">
                      <option.icon className="h-4 w-4" />
                      <span>{option.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {renderQRForm()}

          <Button
            onClick={generateQR}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90 disabled:opacity-50"
          >
            <QrCode className="h-4 w-4 mr-2" />
            {isGenerating
              ? "Generating..."
              : `Generate ${qrTypeOptions.find((opt) => opt.value === qrType)?.label} QR Code`}
          </Button>
        </CardContent>
      </Card>

      {qrCode && (
        <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Generated QR Code</CardTitle>
            <CardDescription className="text-slate-400">
              Scannable {qrTypeOptions.find((opt) => opt.value === qrType)?.label} QR Code - Compatible with all devices
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <div className="p-6 bg-white rounded-xl shadow-2xl">
                <img
                  src={qrCode || "/placeholder.svg"}
                  alt="Generated QR Code"
                  className="w-80 h-80 object-contain"
                  onError={(e) => {
                    console.error("QR code image failed to load")
                    toast({
                      title: "Error",
                      description: "Failed to display QR code image.",
                      variant: "destructive",
                    })
                  }}
                />
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm text-slate-400 mb-4">Scan with any QR code reader or camera app</p>
              <Button onClick={downloadQR} className="bg-gradient-to-r from-purple-400 to-pink-500 hover:opacity-90">
                <Download className="h-4 w-4 mr-2" />
                Download QR Code
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
