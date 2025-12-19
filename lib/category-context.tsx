"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { ProductCategory } from "./products"

type CategoryContextType = {
  selectedCategory: ProductCategory | null
  setSelectedCategory: (category: ProductCategory | null) => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  isAllProductsSelected: boolean
  setIsAllProductsSelected: (value: boolean) => void
}

const CategoryContext = createContext<CategoryContextType | undefined>(undefined)

export function CategoryProvider({ children }: { children: ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [isAllProductsSelected, setIsAllProductsSelected] = useState<boolean>(false)

  return (
    <CategoryContext.Provider value={{ 
      selectedCategory, 
      setSelectedCategory, 
      searchQuery, 
      setSearchQuery,
      isAllProductsSelected,
      setIsAllProductsSelected
    }}>
      {children}
    </CategoryContext.Provider>
  )
}

export function useCategory() {
  const context = useContext(CategoryContext)
  if (context === undefined) {
    throw new Error("useCategory must be used within a CategoryProvider")
  }
  return context
}

