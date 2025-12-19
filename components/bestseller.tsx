"use client"

import { ProductCard } from "@/components/product-card"
import { useLanguage } from "@/lib/i18n/language-context"
import { products, type Product } from "@/lib/products"
import { useEffect, useRef, useState } from "react"

const PRODUCTS_PER_PAGE = 10 // 2 rows × 5 products per row

// Bestseller products - typically the first 10-20 products or featured products
const BESTSELLER_PRODUCTS = products.slice(0, 20) // First 20 products as bestsellers

export function Bestseller() {
  const { t } = useLanguage()
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const observerTarget = useRef<HTMLDivElement>(null)

  // Initialize with first page (10 products = 2 rows × 5)
  useEffect(() => {
    const initialProducts = BESTSELLER_PRODUCTS.slice(0, PRODUCTS_PER_PAGE)
    setDisplayedProducts(initialProducts)
    setCurrentPage(1)
  }, [])

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          const nextPage = currentPage + 1
          const startIndex = currentPage * PRODUCTS_PER_PAGE
          const endIndex = startIndex + PRODUCTS_PER_PAGE
          const nextProducts = BESTSELLER_PRODUCTS.slice(startIndex, endIndex)

          if (nextProducts.length > 0) {
            setIsLoading(true)
            // Random loading delay between 1-3 seconds for realistic UX
            const loadingTime = Math.floor(Math.random() * 2000) + 1000 // 1000ms to 3000ms
            setTimeout(() => {
              setDisplayedProducts((prev) => [...prev, ...nextProducts])
              setCurrentPage(nextPage)
              setIsLoading(false)
            }, loadingTime)
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "200px",
      }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [currentPage, isLoading])

  const hasMoreProducts = displayedProducts.length < BESTSELLER_PRODUCTS.length

  return (
    <section className="bg-blue-light py-16 w-full" data-products-section>
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="text-center mb-12">
          <h2 className="text-display-small font-bold text-navy mb-2">{t.bestseller}</h2>
        </div>

        {BESTSELLER_PRODUCTS.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-body-large text-navy-dark">No bestseller products found.</p>
          </div>
        ) : (
          <>
            {/* Products Grid - Fully responsive with optimal column distribution */}
            <div className="grid grid-cols-1 min-[475px]:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 md:gap-6 mb-8">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Infinite scroll trigger */}
            {hasMoreProducts && (
              <div ref={observerTarget} className="h-24 flex items-center justify-center">
                {isLoading ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="relative w-12 h-12">
                      <div className="absolute inset-0 border-4 border-navy/20 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-navy border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <p className="text-body-medium text-navy-dark font-medium">Loading more products...</p>
                    <p className="text-body-small text-blue-text opacity-60">Please wait a moment</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-2 h-2 bg-navy rounded-full animate-bounce"></div>
                    <p className="text-body-medium text-navy-dark opacity-60">Scroll for more products</p>
                  </div>
                )}
              </div>
            )}

            {/* End of products message */}
            {!hasMoreProducts && displayedProducts.length > 0 && (
              <div className="text-center py-8">
                <p className="text-body-medium text-navy-dark opacity-70">
                  All {BESTSELLER_PRODUCTS.length} bestseller products displayed
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

