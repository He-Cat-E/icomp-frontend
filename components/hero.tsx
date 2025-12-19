"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/i18n/language-context"
import { useCategory } from "@/lib/category-context"
import { useNavigation } from "@/lib/navigation-context"
import { useRouter, usePathname } from "next/navigation"
import { useEffect } from "react"

export function Hero() {
  const { t } = useLanguage()
  const { setIsAllProductsSelected, setSelectedCategory } = useCategory()
  const { startNavigation } = useNavigation()
  const router = useRouter()
  const pathname = usePathname()

  // Only show Hero on root page (/)
  const shouldShowHero = pathname === "/"

  // Reset category state when on root page
  useEffect(() => {
    if (pathname === "/") {
      setIsAllProductsSelected(false)
      setSelectedCategory(null)
    }
  }, [pathname, setIsAllProductsSelected, setSelectedCategory])

  // Handle "Discover Now" button click
  const handleDiscoverNow = () => {
    // Set "All Products" as selected
    setIsAllProductsSelected(true)
    setSelectedCategory(null)
    // Navigate to products page
    startNavigation()
    router.push("/products")
  }

  // Don't render if not on root page
  if (!shouldShowHero) {
    return null
  }

  return (
    <section className="bg-blue-mid py-16">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="font-bold md:text-display-small text-navy text-balance text-display-large">
          {t.heroTitle}
        </p>
        <p className="text-navy-dark mb-8 text-title-large">{t.heroSubtitle}</p>
        <Button 
          size="lg" 
          className="bg-navy hover:bg-navy-dark text-blue-light rounded-full px-8 cursor-pointer"
          onClick={handleDiscoverNow}
        >
          {t.discoverNow}
        </Button>
      </div>
    </section>
  )
}

