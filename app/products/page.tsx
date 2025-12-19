"use client"

import { useMemo } from "react"
import { ProductsPage as ProductsPageComponent } from "@/components/products"
import { getProductsByCategory, filterProductsBySearch } from "@/lib/products"
import { useCategory } from "@/lib/category-context"

export default function ProductsPage() {
  const { selectedCategory, searchQuery } = useCategory()

  // Apply category and search filters (filters and sort are handled in ProductsPage component)
  const products = useMemo(() => {
    // Start with category filter
    let filtered = getProductsByCategory(selectedCategory)

    // Apply search filter
    filtered = filterProductsBySearch(filtered, searchQuery)

    return filtered
  }, [selectedCategory, searchQuery])

  return <ProductsPageComponent products={products} />
}

