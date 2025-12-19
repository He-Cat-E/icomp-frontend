"use client"

import { useEffect, useState } from "react"
import { useNavigation } from "@/lib/navigation-context"
import { useLanguage } from "@/lib/i18n/language-context"

export function RouteLoading() {
  const { isNavigating } = useNavigation()
  const { t } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isNavigating) {
      // Small delay to ensure smooth animation
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 10)
      return () => clearTimeout(timer)
    } else {
      // Fade out when navigation completes
      setIsVisible(false)
    }
  }, [isNavigating])

  if (!isNavigating) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-blue-light/95 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Spinner */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20">
          <div className="absolute inset-0 border-4 border-navy/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-navy border-t-transparent rounded-full animate-spin"></div>
        </div>
        {/* Loading Text */}
        <p className="text-body-medium sm:text-body-large text-navy font-medium">{t.loading}</p>
      </div>
    </div>
  )
}

