"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

export function SlideIn({
  children,
  direction = "left",
}: {
  children: React.ReactNode
  direction?: "left" | "right"
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const translateClass =
    direction === "left"
      ? `${isVisible ? "translate-x-0" : "-translate-x-10"}`
      : `${isVisible ? "translate-x-0" : "translate-x-10"}`

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${translateClass} ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      {children}
    </div>
  )
}
