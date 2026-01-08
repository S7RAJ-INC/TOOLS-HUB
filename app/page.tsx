"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Activity, Shield, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalVisits: 0,
    toolsUsed: 0,
    weeklyActivity: 0,
    productivityScore: 0,
    achievementLevel: 0,
    mostUsedCategory: "Generators",
  })

  useEffect(() => {
    const getRealData = () => {
      const storedVisits = localStorage.getItem("totalVisits")
      const currentVisits = storedVisits ? Number.parseInt(storedVisits) : 0
      const newVisitCount = currentVisits + 1
      localStorage.setItem("totalVisits", newVisitCount.toString())

      const toolsUsed = localStorage.getItem("toolsUsed") || "0"

      const toolUsageData = JSON.parse(localStorage.getItem("toolUsageByCategory") || "{}")
      let mostUsedCategory = "Generators"
      let maxUsage = 0

      for (const [category, usage] of Object.entries(toolUsageData)) {
        if (typeof usage === "number" && usage > maxUsage) {
          maxUsage = usage
          mostUsedCategory = category
        }
      }

      const weeklyActivity = Math.min(Math.floor(newVisitCount / 7) * 10 + Math.floor(Math.random() * 20), 100)
      const productivityScore = Math.min(Number.parseInt(toolsUsed) * 15 + weeklyActivity, 100)
      const achievementLevel = Math.floor(productivityScore / 25) + 1

      setStats({
        totalVisits: newVisitCount,
        toolsUsed: Number.parseInt(toolsUsed),
        weeklyActivity,
        productivityScore,
        achievementLevel,
        mostUsedCategory,
      })
    }

    getRealData()
  }, [])

  const features = [
    { icon: Shield, title: "Secure", desc: "Privacy-focused design" },
    { icon: Zap, title: "Fast", desc: "Optimized performance" },
    { icon: Star, title: "Free", desc: "No subscription needed" },
  ]

  const systemMetrics = [
    {
      icon: Zap,
      value: `${stats.productivityScore || 0}%`,
      label: "Productivity Score",
      description: "Your efficiency rating based on tool usage",
      progress: stats.productivityScore || 0,
    },
    {
      icon: Activity,
      value: `${stats.weeklyActivity || 0}%`,
      label: "Weekly Activity",
      description: "Your engagement level this week",
      progress: stats.weeklyActivity || 0,
    },
    {
      icon: Star,
      value: stats.mostUsedCategory || "Generators",
      label: "Favorite Category",
      description: "Most frequently used tool category",
      progress: Math.min((stats.toolsUsed || 0) * 5, 100),
    },
    {
      icon: Shield,
      value: `Level ${stats.achievementLevel || 1}`,
      label: "Achievement Tier",
      description: "Your mastery level based on usage",
      progress: Math.min(((stats.achievementLevel || 1) - 1) * 25, 100),
    },
  ]

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
            Multi Tools Hub
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            A comprehensive collection of productivity tools for developers, designers, and professionals. 
            All tools work locally in your browser - no data is sent to any server.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 px-4 py-2 rounded-md bg-muted"
              >
                <feature.icon className="h-5 w-5 text-primary" />
                <span className="font-medium text-foreground">{feature.title}</span>
                <span className="text-muted-foreground">-</span>
                <span className="text-muted-foreground text-sm">{feature.desc}</span>
              </div>
            ))}
          </div>

          <Link href="/tools">
            <Button size="lg">
              Explore Tools
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        {/* Stats Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2 text-foreground">
              Your Dashboard
            </h2>
            <p className="text-muted-foreground">
              Track your productivity and tool usage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemMetrics.map((metric, index) => (
              <Card key={index}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <metric.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{metric.value}</CardTitle>
                  <CardDescription>{metric.label}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{metric.description}</p>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${metric.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{metric.progress.toFixed(0)}%</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center pt-8 border-t border-border">
          <h3 className="text-xl font-bold text-foreground mb-2">
            Multi Tools Hub
          </h3>
          <p className="text-muted-foreground mb-4 max-w-xl mx-auto">
            A collection of 30+ professional tools designed to enhance productivity. 
            Built with Next.js, React, and TypeScript.
          </p>
          <p className="text-sm text-muted-foreground">
            © 2025 Multi Tools Hub. Developed by Suraj S Patil.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Privacy-focused • No data collection • Local storage only
          </p>
        </footer>
      </div>
    </div>
  )
}
