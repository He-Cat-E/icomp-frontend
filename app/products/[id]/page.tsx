"use client"

import { useParams } from "next/navigation"
import { ProductDetail } from "@/components/product-detail"
import { getProductById, getPreviousProduct, getNextProduct, getRelatedProducts } from "@/lib/products"
import { notFound } from "next/navigation"

export default function ProductDetailPage() {
  const params = useParams()
  const productId = parseInt(params.id as string, 10)

  if (isNaN(productId)) {
    notFound()
  }

  const product = getProductById(productId)

  if (!product) {
    notFound()
  }

  const previousProduct = getPreviousProduct(productId)
  const nextProduct = getNextProduct(productId)
  const relatedProducts = getRelatedProducts(product, 4)

  return (
    <ProductDetail 
      product={product}
      previousProduct={previousProduct}
      nextProduct={nextProduct}
      relatedProducts={relatedProducts}
    />
  )
}

