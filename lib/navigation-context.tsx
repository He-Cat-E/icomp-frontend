"use client"

import { createContext, useContext, useState, ReactNode, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

type NavigationContextType = {
  isNavigating: boolean
  startNavigation: () => void
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [isNavigating, setIsNavigating] = useState(false)
  const pathname = usePathname()
  const prevPathnameRef = useRef<string | null>(null)
  const navigationTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Intercept all link clicks globally
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const link = target.closest("a[href]")
      
      if (link) {
        const href = link.getAttribute("href")
        // Check if it's an internal Next.js link
        if (href && href.startsWith("/") && !href.startsWith("//") && !href.startsWith("http")) {
          // Internal navigation - check if it's different from current path
          const currentPath = window.location.pathname
          if (href !== currentPath && !link.hasAttribute("target")) {
            // Show loading immediately
            setIsNavigating(true)
          }
        }
      }
    }

    // Use capture phase to catch clicks early
    document.addEventListener("click", handleClick, true)
    return () => document.removeEventListener("click", handleClick, true)
  }, [])

  // Reset navigation state when pathname changes (navigation complete)
  useEffect(() => {
    if (prevPathnameRef.current !== null && prevPathnameRef.current !== pathname) {
      // Navigation completed, hide loading after a brief delay
      if (navigationTimeoutRef.current) {
        clearTimeout(navigationTimeoutRef.current)
      }
      navigationTimeoutRef.current = setTimeout(() => {
        setIsNavigating(false)
      }, 300)
    }
    prevPathnameRef.current = pathname
  }, [pathname])

  // Cleanup
  useEffect(() => {
    return () => {
      if (navigationTimeoutRef.current) {
        clearTimeout(navigationTimeoutRef.current)
      }
    }
  }, [])

  const startNavigation = () => {
    setIsNavigating(true)
  }

  return (
    <NavigationContext.Provider value={{ isNavigating, startNavigation }}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (context === undefined) {
    throw new Error("useNavigation must be used within a NavigationProvider")
  }
  return context
}

