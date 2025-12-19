"use client"

import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"
import { useState } from "react"

type Product = {
  id: number
  name: string
  price: string
  image: string
  badge?: string
}

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useLanguage()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/products/${product.id}`}
      className="group relative bg-blue-light rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-blue-border/30 hover:border-navy/50 cursor-pointer w-full min-w-0 product-card block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gradient-to-br from-blue-light/30 to-blue-muted/20 overflow-hidden">
        {product.badge && (
          <Badge className="absolute top-3 right-3 z-10 bg-navy text-blue-light rounded-full h-7 w-7 flex items-center justify-center p-0 text-xs font-bold shadow-lg border-2 border-blue-light">
            {product.badge}
          </Badge>
        )}
        <div className="relative w-full h-full p-6 transition-transform duration-300 group-hover:scale-105">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-contain transition-opacity duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
          />
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/5 transition-colors duration-300 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-5 bg-blue-light">
        <h3 className="text-navy font-semibold mb-2 text-title-medium line-clamp-2 min-h-[3.5rem] group-hover:text-navy-dark transition-colors">
          {product.name}
        </h3>
        <p className="text-blue-text text-body-small mb-3 opacity-70">{t.exclVat}</p>
        <div className="flex items-baseline justify-between">
          <p className="text-navy font-bold text-title-large group-hover:text-navy-dark transition-colors">
            {product.price}
          </p>
        </div>
      </div>

      {/* Shine effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-light/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>
    </Link>
  )
}

