import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"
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
    <html lang="en" suppressHydrationWarning>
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
      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <LanguageProvider>
              <Navigation />
              <main className="min-h-screen">
            {children}
          </main>
          <Toaster />
          </LanguageProvider>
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
