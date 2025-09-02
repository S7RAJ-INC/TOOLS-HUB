import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

export const metadata: Metadata = {
  title: "Multi Tools Point Hub - Professional Tools Collection",
  description:
    "A comprehensive collection of 20+ professional-grade tools for developers, designers, and professionals. Built by Suraj.",
  generator: "Multi Tools Point Hub",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Navigation />
          <main className="min-h-screen futuristic-bg relative overflow-hidden">
            {/* Enhanced floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div
                className="particle absolute w-2 h-2 bg-cyan-400 rounded-full"
                style={{ left: "10%", animationDelay: "0s" }}
              ></div>
              <div
                className="particle absolute w-1 h-1 bg-purple-400 rounded-full"
                style={{ left: "20%", animationDelay: "2s" }}
              ></div>
              <div
                className="particle absolute w-3 h-3 bg-blue-400 rounded-full"
                style={{ left: "30%", animationDelay: "4s" }}
              ></div>
              <div
                className="particle absolute w-2 h-2 bg-pink-400 rounded-full"
                style={{ left: "40%", animationDelay: "6s" }}
              ></div>
              <div
                className="particle absolute w-1 h-1 bg-emerald-400 rounded-full"
                style={{ left: "50%", animationDelay: "8s" }}
              ></div>
              <div
                className="particle absolute w-2 h-2 bg-orange-400 rounded-full"
                style={{ left: "60%", animationDelay: "10s" }}
              ></div>
              <div
                className="particle absolute w-3 h-3 bg-indigo-400 rounded-full"
                style={{ left: "70%", animationDelay: "12s" }}
              ></div>
              <div
                className="particle absolute w-1 h-1 bg-yellow-400 rounded-full"
                style={{ left: "80%", animationDelay: "14s" }}
              ></div>
              <div
                className="particle absolute w-2 h-2 bg-red-400 rounded-full"
                style={{ left: "90%", animationDelay: "16s" }}
              ></div>
            </div>

            {/* Enhanced floating gradient orbs */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 rounded-full mix-blend-multiply filter blur-3xl animate-float-delayed"></div>
              <div className="absolute bottom-0 left-0 w-88 h-88 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 rounded-full mix-blend-multiply filter blur-3xl animate-float-slow"></div>
              <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-float-reverse"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
            </div>
            {children}
          </main>
          <Toaster />
        </ThemeProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                'use strict';
                
                // Immediate error suppression before any components load
                const suppressResizeObserverError = (e) => {
                  if (e && (
                    (e.message && e.message.includes('ResizeObserver')) ||
                    (e.error && e.error.message && e.error.message.includes('ResizeObserver')) ||
                    (typeof e === 'string' && e.includes('ResizeObserver'))
                  )) {
                    e.stopPropagation && e.stopPropagation();
                    e.stopImmediatePropagation && e.stopImmediatePropagation();
                    e.preventDefault && e.preventDefault();
                    return true;
                  }
                  return false;
                };

                // Override ResizeObserver constructor to prevent loops
                if (typeof ResizeObserver !== 'undefined') {
                  const OriginalResizeObserver = ResizeObserver;
                  window.ResizeObserver = class SafeResizeObserver extends OriginalResizeObserver {
                    constructor(callback) {
                      let isProcessing = false;
                      const safeCallback = (entries, observer) => {
                        if (isProcessing) return;
                        isProcessing = true;
                        
                        requestAnimationFrame(() => {
                          try {
                            callback(entries, observer);
                          } catch (error) {
                            if (!suppressResizeObserverError(error)) {
                              console.warn('ResizeObserver callback error:', error);
                            }
                          } finally {
                            isProcessing = false;
                          }
                        });
                      };
                      super(safeCallback);
                    }
                  };
                }

                // Multiple error capture methods
                window.addEventListener('error', suppressResizeObserverError, true);
                window.addEventListener('unhandledrejection', (e) => {
                  if (suppressResizeObserverError(e.reason)) {
                    e.preventDefault();
                  }
                }, true);

                // Override console methods
                const originalError = console.error;
                const originalWarn = console.warn;
                
                console.error = function(...args) {
                  if (args.some(arg => typeof arg === 'string' && arg.includes('ResizeObserver'))) {
                    return;
                  }
                  originalError.apply(console, args);
                };

                console.warn = function(...args) {
                  if (args.some(arg => typeof arg === 'string' && arg.includes('ResizeObserver'))) {
                    return;
                  }
                  originalWarn.apply(console, args);
                };

                // Global error handler as final catch
                window.onerror = function(message, source, lineno, colno, error) {
                  return suppressResizeObserverError({ message, error });
                };

                // Handle promise rejections
                window.onunhandledrejection = function(e) {
                  if (suppressResizeObserverError(e.reason)) {
                    e.preventDefault();
                    return true;
                  }
                  return false;
                };
              })();
            `,
          }}
        />
      </body>
    </html>
  )
}
