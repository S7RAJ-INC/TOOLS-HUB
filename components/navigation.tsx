"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Home, Wrench, Settings, Info, MessageCircle, Bot, Menu, X, Zap, LogIn } from "lucide-react"

const navigationItems = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Tools", href: "/tools", icon: Wrench },
  { name: "AI Assistant", href: "/assistant", icon: Bot },
  { name: "About", href: "/about", icon: Info },
  { name: "Contact", href: "/contact", icon: MessageCircle },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Account", href: "/account", icon: LogIn },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const checkSession = () => {
      const sessionToken = localStorage.getItem("userSession")
      const sessionExpiry = localStorage.getItem("sessionExpiry")

      if (sessionToken && sessionExpiry) {
        const now = Date.now()
        if (now < Number.parseInt(sessionExpiry)) {
          setIsAuthenticated(true)
        } else {
          // Session expired, clear it
          localStorage.removeItem("userSession")
          localStorage.removeItem("sessionExpiry")
          setIsAuthenticated(false)
        }
      }
    }

    checkSession()
  }, [])

  const filteredNavigationItems = navigationItems.filter((item) => item.name !== "Sign In" && item.name !== "Sign Up")

  const NavLink = ({ item, mobile = false }: { item: (typeof navigationItems)[0]; mobile?: boolean }) => {
    const isActive = pathname === item.href

    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <Link
          href={item.href}
          onClick={() => mobile && setIsOpen(false)}
          className={`relative flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all duration-300 group ${
            isActive
              ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 shadow-lg shadow-cyan-500/20 backdrop-blur-sm border border-cyan-400/30"
              : "text-slate-300 hover:text-cyan-300 hover:bg-slate-800/60 backdrop-blur-sm border border-transparent hover:border-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/10"
          }`}
        >
          <motion.div whileHover={{ rotate: isActive ? 0 : 10 }} transition={{ duration: 0.2 }}>
            <item.icon
              className={`h-4 w-4 ${isActive ? "text-cyan-300 drop-shadow-glow" : "group-hover:text-cyan-400"}`}
            />
          </motion.div>
          <span className={`${mobile ? "text-base" : "text-sm"} font-medium`}>{item.name}</span>

          {isActive && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-400/30"
              initial={false}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
        </Link>
      </motion.div>
    )
  }

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl bg-slate-900/90 border-b border-cyan-500/30 shadow-2xl shadow-cyan-500/10"
            : "backdrop-blur-md bg-slate-900/70 border-b border-cyan-500/20"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link href="/" className="flex items-center space-x-3 group">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6, type: "spring" }}
                  className="relative p-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-lg shadow-cyan-500/30 group-hover:shadow-xl group-hover:shadow-cyan-500/40"
                >
                  <Zap className="h-6 w-6 text-white drop-shadow-lg" />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent group-hover:from-cyan-200 group-hover:via-blue-300 group-hover:to-purple-300 transition-all duration-300">
                    Multi Tools Hub
                  </span>
                  <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                    Professional Tools Suite
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Desktop Navigation Links */}
            <motion.div
              className="hidden md:flex items-center space-x-2"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {filteredNavigationItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                >
                  <NavLink item={item} />
                </motion.div>
              ))}
            </motion.div>

            {/* Version Badge & Mobile Menu */}
            <motion.div
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Badge
                variant="outline"
                className="hidden sm:flex border-cyan-500/50 text-cyan-300 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 transition-all duration-300"
              >
                <Sparkles className="h-3 w-3 mr-1" />
                v2.0
              </Badge>

              {/* Mobile Menu Button */}
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 border border-transparent hover:border-cyan-500/30 backdrop-blur-sm transition-all duration-300"
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-80 bg-slate-900/95 backdrop-blur-xl border-l border-cyan-500/30 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-700/50">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 shadow-lg">
                        <Zap className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                          Multi Tools Hub
                        </span>
                        <p className="text-xs text-slate-400">Professional Suite</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsOpen(false)}
                      className="text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {filteredNavigationItems.map((item) => (
                      <NavLink key={item.name} item={item} mobile />
                    ))}
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 space-y-4">
                    <Badge
                      variant="outline"
                      className="w-full justify-center border-cyan-500/50 text-cyan-400 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm py-2"
                    >
                      <Sparkles className="h-3 w-3 mr-1" />
                      Version 2.0 - Enhanced
                    </Badge>
                    <p className="text-xs text-slate-500 text-center">Crafted by Suraj</p>
                  </div>
                </SheetContent>
              </Sheet>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Spacer for fixed navigation */}
      <div className="h-18" />
    </>
  )
}
