"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Zap, Shield, Code, Palette, Users, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const features = [
    {
      icon: Zap,
      title: "Fast Performance",
      description: "Optimized for speed and efficiency",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data stays on your device",
    },
    {
      icon: Palette,
      title: "Clean Design",
      description: "Simple and intuitive interface",
    },
    {
      icon: Code,
      title: "Modern Stack",
      description: "Built with latest technologies",
    },
  ]

  const stats = [
    { label: "Tools Available", value: "30+" },
    { label: "Categories", value: "9" },
    { label: "Languages", value: "6" },
    { label: "Open Source", value: "Yes" },
  ]

  const techStack = [
    "React 19",
    "Next.js 15",
    "TypeScript",
    "Tailwind CSS",
    "Radix UI",
    "Lucide Icons",
  ]

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" size="sm" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            About Multi Tools Hub
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive collection of professional-grade tools designed to enhance your productivity.
            Built with modern technologies and a focus on privacy.
          </p>
        </div>

        {/* Mission */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To provide developers, designers, and professionals with a unified platform of essential tools 
              that are fast, reliable, and easy to use. All tools work entirely in your browser without 
              requiring any installations or sign-ups. Your data never leaves your device.
            </p>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tech Stack */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Technology Stack</CardTitle>
            <CardDescription>Built with modern, reliable technologies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Developer */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>Developer</CardTitle>
                <CardDescription>Suraj S Patil</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              This project was created as part of the IT Bachelor's degree program at 
              SM Shetty College of Science, Commerce & Management Studies under the 
              guidance of Prof. Himani Shukla.
            </p>
            <Link href="/contact">
              <Button>Get In Touch</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
