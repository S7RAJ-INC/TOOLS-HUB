"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Settings, Palette, Volume2, Bell, Shield, RotateCcw, Save, Moon, Sun, Monitor, Sparkles } from "lucide-react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    theme: "dark",
    soundEnabled: true,
    notificationsEnabled: true,
    animationsEnabled: true,
    autoSave: true,
    volume: [75],
    language: "en",
    fontSize: "medium",
  })

  const { toast } = useToast()

  const updateTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const isUpdatingRef = useRef(false)

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem("multitoolshub-settings")
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings)
        setSettings(parsedSettings)

        if (parsedSettings.theme === "dark") {
          document.documentElement.classList.add("dark")
        } else if (parsedSettings.theme === "light") {
          document.documentElement.classList.remove("dark")
        } else if (parsedSettings.theme === "system") {
          const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
          document.documentElement.classList.toggle("dark", prefersDark)
        }
      }
    } catch (error) {
      console.error("Failed to load settings:", error)
    }
  }, [])

  const saveSettings = () => {
    try {
      localStorage.setItem("multitoolshub-settings", JSON.stringify(settings))

      if (settings.theme === "dark") {
        document.documentElement.classList.add("dark")
      } else if (settings.theme === "light") {
        document.documentElement.classList.remove("dark")
      } else if (settings.theme === "system") {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
        document.documentElement.classList.toggle("dark", prefersDark)
      }

      document.documentElement.style.fontSize =
        settings.fontSize === "small" ? "14px" : settings.fontSize === "large" ? "18px" : "16px"

      toast({
        title: "Settings Saved",
        description: "Your preferences have been applied successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      })
    }
  }

  const resetSettings = () => {
    try {
      const defaultSettings = {
        theme: "dark",
        soundEnabled: true,
        notificationsEnabled: true,
        animationsEnabled: true,
        autoSave: true,
        volume: [75],
        language: "en",
        fontSize: "medium",
      }
      setSettings(defaultSettings)
      localStorage.setItem("multitoolshub-settings", JSON.stringify(defaultSettings))

      document.documentElement.classList.add("dark")
      document.documentElement.style.fontSize = "16px"

      toast({
        title: "Settings Reset",
        description: "All settings have been reset and applied.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reset settings. Please try again.",
        variant: "destructive",
      })
    }
  }

  const debouncedUpdateSetting = useCallback((key: string, value: any) => {
    // Prevent multiple simultaneous updates
    if (isUpdatingRef.current) return

    // Clear any pending updates
    if (updateTimeoutRef.current) {
      clearTimeout(updateTimeoutRef.current)
    }

    // Update state immediately for UI responsiveness
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))

    // Batch DOM updates to prevent ResizeObserver loops
    updateTimeoutRef.current = setTimeout(() => {
      isUpdatingRef.current = true

      try {
        if (key === "theme") {
          // Use a single batch update for theme changes
          const root = document.documentElement
          root.classList.remove("dark")

          if (value === "dark") {
            root.classList.add("dark")
          } else if (value === "system") {
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
            if (prefersDark) {
              root.classList.add("dark")
            }
          }
        }

        if (key === "fontSize") {
          // Use a single update for font size changes
          const fontSize = value === "small" ? "14px" : value === "large" ? "18px" : "16px"
          document.documentElement.style.fontSize = fontSize
        }
      } catch (error) {
        console.error("Error updating DOM:", error)
      } finally {
        isUpdatingRef.current = false
      }
    }, 100) // Increased debounce time to prevent rapid changes
  }, [])

  useEffect(() => {
    return () => {
      if (updateTimeoutRef.current) {
        clearTimeout(updateTimeoutRef.current)
      }
    }
  }, [])

  const settingSections = [
    {
      title: "Appearance",
      icon: Palette,
      gradient: "from-purple-400 to-pink-500",
      settings: [
        {
          key: "theme",
          label: "Theme",
          description: "Choose your preferred color scheme",
          type: "select",
          options: [
            { value: "light", label: "Light", icon: Sun },
            { value: "dark", label: "Dark", icon: Moon },
            { value: "system", label: "System", icon: Monitor },
          ],
        },
        {
          key: "fontSize",
          label: "Font Size",
          description: "Adjust text size for better readability",
          type: "select",
          options: [
            { value: "small", label: "Small" },
            { value: "medium", label: "Medium" },
            { value: "large", label: "Large" },
          ],
        },
        {
          key: "animationsEnabled",
          label: "Animations",
          description: "Enable smooth animations and transitions",
          type: "switch",
        },
      ],
    },
    {
      title: "Audio",
      icon: Volume2,
      gradient: "from-green-400 to-emerald-500",
      settings: [
        {
          key: "soundEnabled",
          label: "Sound Effects",
          description: "Enable audio feedback for interactions",
          type: "switch",
        },
        {
          key: "volume",
          label: "Volume",
          description: "Adjust the volume level",
          type: "slider",
          min: 0,
          max: 100,
        },
      ],
    },
    {
      title: "Notifications",
      icon: Bell,
      gradient: "from-blue-400 to-cyan-500",
      settings: [
        {
          key: "notificationsEnabled",
          label: "Push Notifications",
          description: "Receive notifications about updates",
          type: "switch",
        },
      ],
    },
    {
      title: "Privacy & Data",
      icon: Shield,
      gradient: "from-orange-400 to-red-500",
      settings: [
        {
          key: "autoSave",
          label: "Auto Save",
          description: "Automatically save your work",
          type: "switch",
        },
        {
          key: "language",
          label: "Language",
          description: "Choose your preferred language",
          type: "select",
          options: [
            { value: "en", label: "English" },
            { value: "es", label: "Español" },
            { value: "fr", label: "Français" },
            { value: "de", label: "Deutsch" },
          ],
        },
      ],
    },
  ]

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center space-x-3 mb-6">
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
            className="p-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 glow-cyan"
          >
            <Settings className="h-8 w-8 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Settings
            </span>
          </h1>
        </div>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          Customize your experience and manage your preferences with our advanced settings panel
        </p>
      </motion.div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {settingSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 * sectionIndex }}
          >
            <Card className="glass-card hover:glow-cyan transition-all duration-300 hover:shadow-lg card-3d">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${section.gradient} flex items-center justify-center shadow-lg glow-cyan`}
                  >
                    <section.icon className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <CardTitle className="text-xl text-white flex items-center space-x-2">
                      <span>{section.title}</span>
                      <Sparkles className="h-4 w-4 text-cyan-400" />
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {section.settings.map((setting) => (
                  <motion.div
                    key={setting.key}
                    whileHover={{ x: 4, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between py-4 px-4 rounded-lg glass-card hover:glow-cyan transition-all duration-300"
                  >
                    <div className="flex-1">
                      <Label className="text-white font-medium text-base">{setting.label}</Label>
                      <p className="text-sm text-slate-400 mt-1">{setting.description}</p>
                    </div>
                    <div className="ml-4">
                      {setting.type === "switch" && (
                        <Switch
                          checked={settings[setting.key as keyof typeof settings] as boolean}
                          onCheckedChange={(checked) => debouncedUpdateSetting(setting.key, checked)}
                          className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-cyan-400 data-[state=checked]:to-blue-500"
                        />
                      )}
                      {setting.type === "select" && (
                        <Select
                          value={settings[setting.key as keyof typeof settings] as string}
                          onValueChange={(value) => debouncedUpdateSetting(setting.key, value)}
                        >
                          <SelectTrigger className="w-40 glass-card text-white hover:glow-cyan transition-colors duration-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="glass-card">
                            {setting.options?.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                                className="text-white hover:bg-slate-700/50 focus:bg-cyan-500/20"
                              >
                                <div className="flex items-center space-x-2">
                                  {option.icon && <option.icon className="h-4 w-4" />}
                                  <span>{option.label}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      {setting.type === "slider" && (
                        <div className="w-32">
                          <Slider
                            value={settings[setting.key as keyof typeof settings] as number[]}
                            onValueChange={(value) => debouncedUpdateSetting(setting.key, value)}
                            max={setting.max}
                            min={setting.min}
                            step={1}
                            className="w-full [&_[role=slider]]:bg-gradient-to-r [&_[role=slider]]:from-cyan-400 [&_[role=slider]]:to-blue-500 [&_[role=slider]]:border-0"
                          />
                          <div className="text-center text-sm text-cyan-400 mt-2 font-medium">
                            {(settings[setting.key as keyof typeof settings] as number[])[0]}%
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 mt-12"
      >
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
          <Button
            onClick={saveSettings}
            className="w-full gradient-button text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 py-3"
          >
            <Save className="h-5 w-5 mr-2" />
            Save Settings
          </Button>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
          <Button
            onClick={resetSettings}
            variant="outline"
            className="w-full border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-400/70 hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 glass-card py-3 bg-transparent"
          >
            <RotateCcw className="h-5 w-5 mr-2" />
            Reset to Default
          </Button>
        </motion.div>
      </motion.div>
    </div>
  )
}
