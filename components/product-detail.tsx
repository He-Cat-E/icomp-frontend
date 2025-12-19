"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProductCard } from "@/components/product-card"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useLanguage } from "@/lib/i18n/language-context"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react"
import type { Product } from "@/lib/products"

type ProductDetailProps = {
  product: Product
  previousProduct?: Product
  nextProduct?: Product
  relatedProducts?: Product[]
}

// Helper function to check if description is long (more than 3-4 lines)
const isDescriptionLong = (description: string | undefined): boolean => {
  if (!description) return false
  // Approximate: 3-4 lines = ~200-300 characters
  return description.length > 200
}

// Helper function to truncate description to 3-4 lines
const truncateDescription = (description: string, maxLength: number = 250): string => {
  if (description.length <= maxLength) return description
  return description.substring(0, maxLength).trim() + "..."
}

export function ProductDetail({ product, previousProduct, nextProduct, relatedProducts = [] }: ProductDetailProps) {
  const { t } = useLanguage()
  const { addToCart } = useCart()
  const { toast } = useToast()
  const [isDetailsPanelOpen, setIsDetailsPanelOpen] = useState(false)

  const handleAddToCart = () => {
    addToCart(product)
    toast({
      title: t.productAddedToCart,
      description: product.name,
    })
  }

  const hasLongDescription = isDescriptionLong(product.description)
  const displayDescription = hasLongDescription && product.description
    ? truncateDescription(product.description)
    : product.description || t.noDescriptionAvailable

  return (
    <section className="bg-blue-light py-4 sm:py-6 md:py-8 lg:py-12">
      <div className="max-w-container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 sm:gap-2 text-body-small sm:text-body-medium text-navy hover:text-navy-dark mb-3 sm:mb-4 md:mb-6 lg:mb-8 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span>{t.backToProducts}</span>
        </Link>

        {/* Product Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="relative aspect-square bg-blue-light rounded-lg sm:rounded-xl overflow-hidden border border-blue-border/30">
            {product.badge && (
              <Badge className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 z-10 bg-navy text-blue-light rounded-full h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 flex items-center justify-center p-0 text-[10px] sm:text-xs md:text-sm font-bold shadow-lg border-2 border-blue-light">
                {product.badge}
              </Badge>
            )}
            <div className="relative w-full h-full p-3 sm:p-4 md:p-6 lg:p-8">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-contain"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex-1">
              <h1 className="text-headline-small sm:text-headline-medium md:text-headline-large lg:text-display-medium font-bold text-navy mb-2 sm:mb-3 md:mb-4 break-words">
                {product.name}
              </h1>
              
              <div className="mb-3 sm:mb-4 md:mb-6">
                <p className="text-blue-text text-body-small sm:text-body-medium mb-0.5 sm:mb-1 md:mb-2">{t.exclVat}</p>
                <p className="text-navy font-bold text-title-medium sm:text-title-large md:text-display-small lg:text-display-medium">
                  {product.price}
                </p>
              </div>

              {/* Categories */}
              <div className="mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                <h3 className="text-title-small sm:text-title-medium md:text-title-md font-semibold text-navy mb-1.5 sm:mb-2 md:mb-3">{t.categories}</h3>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {product.category.map((cat) => (
                    <span
                      key={cat}
                      className="px-2 sm:px-2.5 md:px-3 py-0.5 sm:py-1 bg-blue-mid text-navy rounded-full text-body-small sm:text-body-medium"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                <h3 className="text-title-small sm:text-title-medium md:text-title-md font-semibold text-navy mb-1.5 sm:mb-2 md:mb-3">{t.description}</h3>
                <p className="text-body-small sm:text-body-medium md:text-body-medium text-navy leading-relaxed">
                  {displayDescription}
                </p>
                {hasLongDescription && (
                  <button
                    onClick={() => setIsDetailsPanelOpen(true)}
                    className="mt-1.5 sm:mt-2 md:mt-3 cursor-pointer text-body-small sm:text-body-medium text-navy hover:text-navy-dark underline transition-colors"
                  >
                    {t.moreDetails}
                  </button>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col lg:flex-row gap-2.5 sm:gap-3 md:gap-4 pt-3 sm:pt-4 md:pt-6 border-t border-blue-border/30">
              <Button
                size="lg"
                onClick={handleAddToCart}
                className="w-full cursor-pointer sm:flex-1 bg-navy hover:bg-navy-dark text-blue-light rounded-full text-body-small sm:text-body-medium md:text-body-large py-2.5 sm:py-3 [&>svg]:text-blue-light"
              >
                <ShoppingCart className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 mr-1.5 sm:mr-2 text-blue-light" />
                <span className="text-blue-light">{t.addToCart}</span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full cursor-pointer sm:flex-1 border-2 border-navy text-navy hover:bg-navy hover:text-blue-light rounded-full text-body-small sm:text-body-medium md:text-body-large py-2.5 sm:py-3"
              >
                {t.addToFavorites}
              </Button>
            </div>
          </div>
        </div>

        {/* Previous/Next Navigation */}
        {(previousProduct || nextProduct) && (
          <div className="flex sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-12 pt-4 sm:pt-5 md:pt-6 lg:pt-8 border-t border-blue-border/30">
            {previousProduct ? (
              <Link
                href={`/products/${previousProduct.id}`}
                className="flex items-center gap-2 sm:gap-3 text-body-small sm:text-body-medium text-navy hover:text-navy-dark transition-colors group flex-1 sm:flex-none"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="text-body-small text-blue-text">{t.previousProduct}</span>
                  <span className="font-semibold line-clamp-1 sm:max-w-[150px] md:max-w-[200px] truncate">{previousProduct.name}</span>
                </div>
              </Link>
            ) : (
              <div className="flex-1 sm:flex-none"></div>
            )}

            {nextProduct ? (
              <Link
                href={`/products/${nextProduct.id}`}
                className="flex items-center text-right gap-2 sm:gap-3 text-body-small sm:text-body-medium text-navy hover:text-navy-dark transition-colors group sm:ml-auto flex-1 sm:flex-none sm:text-right"
              >
                <div className="flex flex-col min-w-0 flex-1 sm:items-end">
                  <span className="text-body-small text-blue-text">{t.nextProduct}</span>
                  <span className="font-semibold line-clamp-1 sm:max-w-[150px] md:max-w-[200px] truncate">{nextProduct.name}</span>
                </div>
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <div className="flex-1 sm:flex-none"></div>
            )}
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-6 sm:mt-8 md:mt-12 lg:mt-16 pt-6 sm:pt-8 md:pt-10 lg:pt-12 border-t border-blue-border/30">
            <h2 className="text-headline-small sm:text-headline-medium md:text-display-small font-bold text-navy mb-4 sm:mb-5 md:mb-6 lg:mb-8 text-center">
              {t.relatedProducts}
            </h2>
            <div className="grid grid-cols-1 min-[400px]:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Details Panel - Slide in from right */}
      <Sheet open={isDetailsPanelOpen} onOpenChange={setIsDetailsPanelOpen}>
        <SheetContent side="right" className="w-full sm:w-[400px] md:w-[500px] lg:w-[600px] bg-blue-light p-0 flex flex-col">
          <SheetHeader className="px-3 sm:px-4 md:px-6 pt-4 sm:pt-5 md:pt-6">
            <SheetTitle className="text-title-small sm:text-title-medium md:text-title-md lg:text-title-large font-bold text-navy">
              {t.description}
            </SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-6 mt-3 sm:mt-4 md:mt-6">
            <div className="prose max-w-none">
              <p className="text-body-small sm:text-body-medium md:text-body-large text-navy leading-relaxed whitespace-pre-line">
                {product.description || t.noDescriptionAvailable}
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </section>
  )
}

