"use client"

import { Search, ShoppingCart, User, Heart, Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useCategory } from "@/lib/category-context"
import { useCart } from "@/lib/cart-context"
import { useNavigation } from "@/lib/navigation-context"
import { CartPanel } from "@/components/cart-panel"
import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const { t } = useLanguage()
  const { selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, setIsAllProductsSelected } = useCategory()
  const { getProductCount } = useCart()
  const { startNavigation } = useNavigation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  
  const cartProductCount = getProductCount()

  // Computer models - these are categories at the same level as "amiga", "commodore", etc.
  const computerModels = [
    { label: "C64/C128", category: "c64-c128" },
    { label: "Amiga 500", category: "amiga-500" },
    { label: "Amiga 600", category: "amiga-600" },
    { label: "Amiga 1000", category: "amiga-1000" },
    { label: "Amiga 1200", category: "amiga-1200" },
    { label: "Amiga 2000/2500", category: "amiga-2000" },
    { label: "Amiga 3000(T)", category: "amiga-3000" },
    { label: "Amiga 4000(T)", category: "amiga-4000" },
  ]

  // Navigation items configuration
  const navigationItems: Array<{ key: keyof typeof t; href: string; category?: string | null }> = [
    { key: "allProducts", href: "/", category: null },
    { key: "amiga", href: "/", category: "amiga" },
    { key: "commodore", href: "/", category: "commodore" },
    { key: "pcIndustrial", href: "/", category: "pc-industrial" },
    { key: "spareParts", href: "/", category: "spare-parts" },
    { key: "yourComputer", href: "/", category: null },
  ]

  // Handle category selection (works for both regular categories and computer models)
  const handleCategoryClick = (category: string | null, e: React.MouseEvent) => {
    e.preventDefault()
    // If category is null, it means "All Products" was clicked
    if (category === null) {
      setIsAllProductsSelected(true)
    } else {
      setIsAllProductsSelected(false)
    }
    setSelectedCategory(category as any)
    
    // Navigate to products page when a category is selected (except on products page already)
    if (pathname !== "/products") {
      startNavigation()
      router.push("/products")
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Main Header */}
      <div className="bg-navy text-blue-light">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between py-2 sm:py-4">
            {/* Logo */}
            <Link 
              href="/" 
              className="flex items-center flex-shrink-0"
              onClick={() => {
                // Reset category state when clicking logo
                setIsAllProductsSelected(false)
                setSelectedCategory(null)
              }}
            >
              <Image
                src="/logo.png"
                alt="Individual Computers"
                width={220}
                height={38}
                className="h-[32px] sm:h-[38px] w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6 text-body-medium">
              <Link href="#" className="hover:text-gray-300 transition-colors">
                {t.info}
              </Link>
              <Link href="/news" className="hover:text-gray-300 transition-colors">
                {t.news}
              </Link>
              <Link href="/impressum" className="hover:text-gray-300 transition-colors">
                {t.imprint}
              </Link>
              <Link href="#" className="hover:text-gray-300 transition-colors">
                {t.supportForum}
              </Link>
              <LanguageSwitcher />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-navy-dark/80 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-blue-light mt-3 pt-3 pb-2">
              <div className="flex flex-col gap-3">
                <Link
                  href="/news"
                  className="hover:text-gray-300 transition-colors text-body-medium py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.news}
                </Link>
                <Link
                  href="#"
                  className="hover:text-gray-300 transition-colors text-body-medium py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.info}
                </Link>
                <Link
                  href="/impressum"
                  className="hover:text-gray-300 transition-colors text-body-medium py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.imprint}
                </Link>
                <Link
                  href="#"
                  className="hover:text-gray-300 transition-colors text-body-medium py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.supportForum}
                </Link>
                <div className="pt-2">
                  <LanguageSwitcher />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sub Header */}
      <div className="bg-blue-light border-b border-blue-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-blue-text pointer-events-none" />
              <Input
                type="search"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 sm:pl-12 h-10 sm:h-11 bg-blue-mid border-blue-border/50 focus:border-navy transition-all duration-200 placeholder:text-blue-text/60 rounded-4xl"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-text hover:text-blue-light transition-colors"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-4 lg:gap-8">
              <Link
                href="/auth"
                className="text-navy hover:text-navy-dark transition-colors flex items-center gap-2 cursor-pointer"
                title={t.login}
                aria-label={t.login}
              >
                <User className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" strokeWidth={1.5} />
                <span className="text-body-large font-medium hidden sm:inline">{t.login}</span>
              </Link>
              <button
                className="text-navy hover:text-navy-dark transition-colors flex items-center gap-2 relative cursor-pointer"
                title={t.favorites}
                aria-label={t.favorites}
              >
                <Heart className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" strokeWidth={1.5} />
                <span className="text-body-large font-medium hidden sm:inline">{t.favorites}</span>
              </button>
              <button
                onClick={() => setCartOpen(true)}
                className="text-navy hover:text-navy-dark transition-colors flex items-center gap-2 relative cursor-pointer"
                title={t.cart}
                aria-label={t.cart}
              >
                <div className="relative">
                  <ShoppingCart className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" strokeWidth={1.5} />
                  {cartProductCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-navy text-blue-light text-[10px] sm:text-xs font-bold rounded-full min-w-[18px] sm:min-w-[20px] h-[18px] sm:h-5 px-1 sm:px-1.5 flex items-center justify-center shadow-lg border-2 border-blue-light">
                      {cartProductCount}
                    </span>
                  )}
                </div>
                <span className="text-body-large font-medium hidden sm:inline">{t.cart}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-blue-mid border-blue-border">
        <div className="max-w-container mx-auto px-3">
          <div className="flex items-center text-body-small overflow-x-auto scrollbar-hide">
            {navigationItems.map((item) => {
              const isActive = item.category === selectedCategory || 
                (item.key === "allProducts" && !selectedCategory)
              
              // Special handling for "yourComputer" with dropdown
              if (item.key === "yourComputer") {
                // Check if any computer model category is selected
                const isComputerModelActive = computerModels.some(
                  (model) => model.category === selectedCategory
                )
                
                return (
                  <DropdownMenu key={item.key} open={dropdownOpen} onOpenChange={setDropdownOpen}>
                    <DropdownMenuTrigger asChild>
                      <button 
                        suppressHydrationWarning
                        className={`whitespace-nowrap px-5 py-3 transition-all cursor-pointer duration-200 hover:bg-blue-light active:bg-blue-light/20 flex items-center gap-1.5 focus:outline-none ${
                          isComputerModelActive ? "bg-blue-light" : ""
                        }`}
                      >
                        <span className="text-body-small">{t[item.key]}</span>
                        <ChevronDown className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      className="bg-blue-mid border border-blue-border min-w-[220px] mt-1 p-1"
                    >
                      {computerModels.map((model) => {
                        const isModelActive = selectedCategory === model.category
                        return (
                          <DropdownMenuItem 
                            key={model.category}
                            onSelect={(e) => {
                              e.preventDefault()
                              handleCategoryClick(model.category, e as any)
                              // Close dropdown after selection
                              setDropdownOpen(false)
                            }}
                            className={`w-full text-left hover:bg-blue-light p-1 cursor-pointer py-2 ${
                              isModelActive ? "bg-blue-light" : ""
                            }`}
                          >
                            <span className="text-body-small pl-4">{model.label}</span>
                          </DropdownMenuItem>
                        )
                      })}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )
              }
              // Regular navigation links with category filtering
              return (
                <button
                  key={item.key}
                  onClick={(e) => handleCategoryClick(item.category || null, e)}
                  className={`whitespace-nowrap transition-all duration-200 cursor-pointer px-5 py-3 hover:bg-blue-light active:bg-blue-light ${
                    isActive ? "bg-blue-light" : ""
                  }`}
                >
                  <span className="text-body-small">{t[item.key]}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Cart Panel */}
      <CartPanel open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  )
}
