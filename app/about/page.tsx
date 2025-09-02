"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Sparkles, Target, Users, Zap, Heart, Code, Palette, Shield, Rocket } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized for speed and performance",
      gradient: "from-yellow-400 to-orange-500",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data stays on your device",
      gradient: "from-green-400 to-emerald-500",
    },
    {
      icon: Palette,
      title: "Beautiful Design",
      description: "Futuristic and intuitive interface",
      gradient: "from-purple-400 to-pink-500",
    },
    {
      icon: Code,
      title: "Modern Tech Stack",
      description: "Built with cutting-edge technologies",
      gradient: "from-blue-400 to-cyan-500",
    },
  ]

  const stats = [
    { label: "Tools Available", value: "20+" },
    { label: "Lines of Code", value: "10K+" },
    { label: "Happy Users", value: "1K+" },
    { label: "Updates", value: "Weekly" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated RGB Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 backdrop-blur-md bg-slate-900/30 border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-cyan-400" />
                <span className="text-lg font-semibold text-white">About Us</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              About Multi Tools Point Hub
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            A comprehensive collection of professional-grade tools designed to enhance your productivity and streamline
            your workflow. Built with cutting-edge technology and a passion for excellence.
          </p>
          <div className="flex items-center justify-center space-x-2 text-cyan-400">
            <Heart className="h-5 w-5 text-red-400" />
            <span className="text-lg">Crafted with love by Suraj</span>
            <Heart className="h-5 w-5 text-red-400" />
          </div>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <Card className="backdrop-blur-md bg-slate-900/30 border-cyan-500/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-3xl text-white mb-4">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
                To provide developers, designers, and professionals with a unified platform of essential tools that are
                fast, reliable, and beautifully designed. We believe that great tools should be accessible to everyone,
                which is why all our tools work entirely in your browser without requiring any installations or
                sign-ups.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="backdrop-blur-md bg-slate-900/30 border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 h-full">
                <CardHeader className="text-center">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center mx-auto mb-4`}
                  >
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-slate-400">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="text-center"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-16"
        >
          <Card className="backdrop-blur-md bg-slate-900/30 border-purple-500/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center mx-auto mb-4">
                <Rocket className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-3xl text-white mb-4">Built With Modern Technology</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "React",
                  "TypeScript",
                  "Next.js",
                  "Tailwind CSS",
                  "Framer Motion",
                  "Canvas API",
                  "Web Audio API",
                  "Web Speech API",
                ].map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="border-purple-500/50 text-purple-400 hover:border-purple-400/70 transition-colors duration-300"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Developer Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-center"
        >
          <Card className="backdrop-blur-md bg-slate-900/30 border-green-500/20 max-w-2xl mx-auto">
            <CardHeader>
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                <Users className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-3xl text-white mb-2">Meet the Developer</CardTitle>
              <CardDescription className="text-lg text-slate-300">
                Hi! I'm Suraj, a passionate full-stack developer who loves creating beautiful and functional web
                applications.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400 mb-6">
                This project represents my commitment to building tools that make developers' lives easier. Every
                feature has been carefully crafted with attention to detail and user experience.
              </p>
              <Link href="/contact">
                <Button className="bg-gradient-to-r from-green-400 to-emerald-500 hover:opacity-90 text-white">
                  Get In Touch
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
