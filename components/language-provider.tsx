"use client"

import React, { createContext, useContext, useState, useEffect, useCallback } from "react"
import { translations, type Language, type TranslationKeys } from "@/lib/translations"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: TranslationKeys
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load saved language from localStorage
    try {
      const savedSettings = localStorage.getItem("multitoolshub-settings")
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings)
        if (parsedSettings.language && translations[parsedSettings.language as Language]) {
          setLanguageState(parsedSettings.language as Language)
        }
      }
    } catch (error) {
      console.error("Failed to load language setting:", error)
    }
  }, [])

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    // Save to localStorage
    try {
      const savedSettings = localStorage.getItem("multitoolshub-settings")
      const settings = savedSettings ? JSON.parse(savedSettings) : {}
      settings.language = lang
      localStorage.setItem("multitoolshub-settings", JSON.stringify(settings))
    } catch (error) {
      console.error("Failed to save language setting:", error)
    }
  }, [])

  const t = translations[language]

  // Prevent hydration mismatch by using default language until mounted
  const contextValue: LanguageContextType = {
    language: mounted ? language : "en",
    setLanguage,
    t: mounted ? t : translations.en,
  }

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
