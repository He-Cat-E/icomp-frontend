"use client"

import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)

    return () => {
      window.removeEventListener("scroll", toggleVisibility)
    }
  }, [])

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 cursor-pointer transition-all duration-500 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-4 scale-90 pointer-events-none"
      }`}
    >
      <button
        onClick={scrollToTop}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group h-14 w-14 rounded-full bg-gradient-to-br from-navy to-navy-dark hover:from-navy-dark hover:to-navy text-blue-light shadow-2xl hover:shadow-[0_10px_40px_rgba(4,35,48,0.6)] transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-blue-light/20 hover:border-blue-light/40 flex items-center justify-center overflow-hidden"
        aria-label="Scroll to top"
      >
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-mid/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Pulse animation rings */}
        <span
          className={`absolute inset-0 rounded-full bg-navy/40 ${
            isHovered ? "animate-ping" : ""
          }`}
          style={{ animationDuration: "1.5s" }}
        />
        <span
          className={`absolute inset-0 rounded-full bg-blue-light/20 ${
            isHovered ? "animate-ping" : ""
          }`}
          style={{ animationDuration: "2s", animationDelay: "0.3s" }}
        />

        {/* Arrow icon with bounce animation */}
        <ArrowUp
          className={`h-6 w-6 relative z-10 cursor-pointer transition-all duration-300 ${
            isHovered
              ? "-translate-y-1 animate-bounce"
              : "translate-y-0"
          }`}
          style={{ animationDuration: "1s" }}
        />

        {/* Shine effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-light/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>

        {/* Tooltip */}
        <div
          className={`absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-navy text-blue-light text-body-small px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg ${
            isVisible ? "" : "hidden"
          }`}
        >
          Scroll to top
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-navy" />
        </div>
      </button>
    </div>
  )
}

