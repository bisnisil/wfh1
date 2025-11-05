"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Analytics } from "@vercel/analytics/next"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const isDark =
      localStorage.getItem("darkMode") === "true" || window.matchMedia("(prefers-color-scheme: dark)").matches
    setDarkMode(isDark)
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const html = document.documentElement
    if (darkMode) {
      html.classList.add("dark")
      localStorage.setItem("darkMode", "true")
    } else {
      html.classList.remove("dark")
      localStorage.setItem("darkMode", "false")
    }
  }, [darkMode, mounted])

  return (
    <>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 p-2 rounded-lg bg-card border border-border hover:bg-muted hover:border-primary/50 transition-colors"
        aria-label="Toggle dark mode"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>
      {children}
      <Analytics />
    </>
  )
}
