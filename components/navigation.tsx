"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { Sparkles, Home, Wrench, Settings, Info, MessageCircle, Bot, Menu, X, Zap, LogIn, User, LogOut, ChevronDown, UserPlus } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [showUserMenu, setShowUserMenu] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { t } = useLanguage()

  const navigationItems = [
    { name: t.nav.dashboard, href: "/", icon: Home },
    { name: t.nav.tools, href: "/tools", icon: Wrench },
    { name: t.nav.aiAssistant, href: "/assistant", icon: Bot },
    { name: t.nav.about, href: "/about", icon: Info },
    { name: t.nav.contact, href: "/contact", icon: MessageCircle },
    { name: t.nav.settings, href: "/settings", icon: Settings },
  ]

  useEffect(() => {
    // Check login status
    const session = localStorage.getItem("userSession")
    const expiry = localStorage.getItem("sessionExpiry")
    const email = localStorage.getItem("userEmail")
    
    if (session && expiry && new Date(expiry) > new Date()) {
      setIsLoggedIn(true)
      setUserEmail(email || "")
    } else {
      setIsLoggedIn(false)
      setUserEmail("")
    }
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("userSession")
    localStorage.removeItem("sessionExpiry")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userName")
    setIsLoggedIn(false)
    setUserEmail("")
    setShowUserMenu(false)
    router.push("/")
  }

  const filteredNavigationItems = navigationItems

  const NavLink = ({ item, mobile = false }: { item: (typeof navigationItems)[0]; mobile?: boolean }) => {
    const isActive = pathname === item.href

    return (
      <div>
        <Link
          href={item.href}
          onClick={() => mobile && setIsOpen(false)}
          className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
            isActive
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <item.icon className="h-4 w-4" />
          <span className={`${mobile ? "text-base" : "text-sm"} font-medium`}>{item.name}</span>
        </Link>
      </div>
    )
  }

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? "bg-background border-b border-border shadow-sm"
            : "bg-background/95 border-b border-border"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="p-2 rounded-lg bg-primary">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-foreground">
                    Multi Tools Hub
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {t.nav.professionalSuite}
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              {filteredNavigationItems.map((item) => (
                <div key={item.name}>
                  <NavLink item={item} />
                </div>
              ))}
            </div>

            {/* Auth Buttons & User Menu */}
            <div className="hidden md:flex items-center space-x-3">
              {isLoggedIn ? (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-md bg-muted hover:bg-muted/80 text-foreground transition-colors"
                  >
                    <User className="h-4 w-4" />
                    <span className="text-sm font-medium truncate max-w-[150px]">{userEmail}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${showUserMenu ? "rotate-180" : ""}`} />
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute top-full right-0 mt-2 w-48 rounded-md bg-card border border-border shadow-lg z-50">
                      <Link
                        href="/account"
                        className="flex items-center space-x-2 px-4 py-3 hover:bg-muted transition-colors"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <User className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">My Account</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-2 px-4 py-3 hover:bg-destructive/10 text-destructive transition-colors border-t border-border"
                      >
                        <LogOut className="h-4 w-4" />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link href="/signin">
                    <Button variant="outline" size="sm">
                      <LogIn className="h-4 w-4 mr-2" />
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button size="sm">
                      <UserPlus className="h-4 w-4 mr-2" />
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Version Badge & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <Badge
                variant="outline"
                className="hidden sm:flex"
              >
                <Sparkles className="h-3 w-3 mr-1" />
                {t.nav.version}
              </Badge>

              {/* Mobile Menu Button */}
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-80 bg-background border-l border-border"
                >
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary">
                        <Zap className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <span className="text-lg font-bold text-foreground">
                          Multi Tools Hub
                        </span>
                        <p className="text-xs text-muted-foreground">Professional Suite</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsOpen(false)}
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    {filteredNavigationItems.map((item) => (
                      <NavLink key={item.name} item={item} mobile />
                    ))}
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 space-y-4">
                    {isLoggedIn ? (
                      <>
                        <Link href="/account">
                          <Button className="w-full" onClick={() => setIsOpen(false)}>
                            <User className="h-4 w-4 mr-2" />
                            My Account
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          className="w-full border-destructive text-destructive hover:bg-destructive/10"
                          onClick={handleLogout}
                        >
                          <LogOut className="h-4 w-4 mr-2" />
                          Logout
                        </Button>
                      </>
                    ) : (
                      <>
                        <Link href="/signin" onClick={() => setIsOpen(false)}>
                          <Button variant="outline" className="w-full">
                            <LogIn className="h-4 w-4 mr-2" />
                            Sign In
                          </Button>
                        </Link>
                        <Link href="/signup" onClick={() => setIsOpen(false)}>
                          <Button className="w-full">
                            <UserPlus className="h-4 w-4 mr-2" />
                            Sign Up
                          </Button>
                        </Link>
                      </>
                    )}
                    <Badge
                      variant="outline"
                      className="w-full justify-center py-2 mt-4"
                    >
                      <Sparkles className="h-3 w-3 mr-1" />
                      {t.nav.version}
                    </Badge>
                    <p className="text-xs text-muted-foreground text-center">{t.nav.craftedBy}</p>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer for fixed navigation */}
      <div className="h-16" />
    </>
  )
}
