"use client"

import { useEffect, useState } from "react"

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
      onComplete()
    }, 2500)

    return () => clearTimeout(timer)
  }, [onComplete])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center overflow-hidden">
      <div className="relative w-24 h-24">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 border-2 border-transparent border-t-primary border-r-primary rounded-full animate-spin glow-primary" />

        {/* Middle rotating ring - opposite direction */}
        <div
          className="absolute inset-4 border-2 border-transparent border-b-accent border-l-accent rounded-full animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
        />

        {/* Inner pulsing circle */}
        <div className="absolute inset-8 border-2 border-secondary rounded-full animate-pulse" />

        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-secondary rounded-full transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Loading text */}
      <div className="absolute bottom-12 text-center">
        <p className="text-sm font-mono text-muted-foreground animate-pulse">Initializing...</p>
      </div>
    </div>
  )
}
