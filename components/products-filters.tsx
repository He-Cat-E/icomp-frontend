"use client"

import { useState, useEffect, useMemo } from "react"
import { useLanguage } from "@/lib/i18n/language-context"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, X } from "lucide-react"
import { CustomCheckbox } from "@/components/ui/custom-checkbox"
import type { ProductCategory } from "@/lib/products"

type ProductsFiltersProps = {
  onFilterChange: (filters: FilterState) => void
  onSortChange: (sortBy: SortOption) => void
  availableCategories: ProductCategory[]
}

export type FilterState = {
  minPrice: string
  maxPrice: string
  selectedCategories: ProductCategory[]
}

export type SortOption = "price-low-high" | "price-high-low" | "name-a-z" | "name-z-a"

export function ProductsFilters({ onFilterChange, onSortChange, availableCategories }: ProductsFiltersProps) {
  const { t } = useLanguage()
  const [sortBy, setSortBy] = useState<SortOption>("price-low-high")
  const [filters, setFilters] = useState<FilterState>({
    minPrice: "",
    maxPrice: "",
    selectedCategories: [],
  })
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)

  // Price range constants
  const PRICE_MIN = 0
  const PRICE_MAX = 500
  const PRICE_STEP = 10

  // Convert filter strings to slider values
  const priceRange = useMemo(() => {
    const min = filters.minPrice ? parseFloat(filters.minPrice) : PRICE_MIN
    const max = filters.maxPrice ? parseFloat(filters.maxPrice) : PRICE_MAX
    return [isNaN(min) ? PRICE_MIN : min, isNaN(max) ? PRICE_MAX : max]
  }, [filters.minPrice, filters.maxPrice])

  // Handle slider value change
  const handlePriceRangeChange = (values: number[]) => {
    const [min, max] = values
    handleFilterChange({
      ...filters,
      minPrice: min === PRICE_MIN ? "" : min.toString(),
      maxPrice: max === PRICE_MAX ? "" : max.toString(),
    })
  }

  // Get unique categories for filter options
  const categoryLabels: Record<ProductCategory, string> = {
    "amiga": t.amiga,
    "commodore": t.commodore,
    "pc-industrial": t.pcIndustrial,
    "spare-parts": t.spareParts,
    "c64-c128": "C64/C128",
    "amiga-500": "Amiga 500",
    "amiga-600": "Amiga 600",
    "amiga-1000": "Amiga 1000",
    "amiga-1200": "Amiga 1200",
    "amiga-2000": "Amiga 2000/2500",
    "amiga-3000": "Amiga 3000(T)",
    "amiga-4000": "Amiga 4000(T)",
  }

  const handleSortChange = (newSort: SortOption) => {
    setSortBy(newSort)
    onSortChange(newSort)
  }

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleCategoryToggle = (category: ProductCategory) => {
    const newCategories = filters.selectedCategories.includes(category)
      ? filters.selectedCategories.filter((c) => c !== category)
      : [...filters.selectedCategories, category]
    
    handleFilterChange({
      ...filters,
      selectedCategories: newCategories,
    })
  }

  const handleClearFilters = () => {
    const clearedFilters: FilterState = {
      minPrice: "",
      maxPrice: "",
      selectedCategories: [],
    }
    setFilters(clearedFilters)
    onFilterChange(clearedFilters)
  }

  const hasActiveFilters = filters.minPrice || filters.maxPrice || filters.selectedCategories.length > 0

  return (
    <aside className="w-full lg:w-80 flex-shrink-0">
      <div className="sticky top-24 bg-blue-light rounded-lg border border-blue-border/50 p-6 space-y-6 shadow-sm">
        {/* Sort Section */}
        <div>
          <h3 className="text-title-md font-bold text-navy mb-4">{t.sortBy}</h3>
          <div className="space-y-2">
            <button
              onClick={() => handleSortChange("price-low-high")}
              className={`w-full text-left px-4 cursor-pointer py-2 rounded-lg transition-colors ${
                sortBy === "price-low-high"
                  ? "bg-navy text-blue-mid"
                  : "bg-blue-mid text-navy hover:bg-blue-mid"
              }`}
            >
              {t.sortPriceLowHigh}
            </button>
            <button
              onClick={() => handleSortChange("price-high-low")}
              className={`w-full text-left px-4 cursor-pointer py-2 rounded-lg transition-colors ${
                sortBy === "price-high-low"
                  ? "bg-navy text-blue-mid"
                  : "bg-blue-mid text-navy hover:bg-blue-mid"
              }`}
            >
              {t.sortPriceHighLow}
            </button>
            <button
              onClick={() => handleSortChange("name-a-z")}
              className={`w-full text-left px-4 cursor-pointer py-2 rounded-lg transition-colors ${
                sortBy === "name-a-z"
                  ? "bg-navy text-blue-mid"
                  : "bg-blue-mid text-navy hover:bg-blue-mid"
              }`}
            >
              {t.sortNameAZ}
            </button>
            <button
              onClick={() => handleSortChange("name-z-a")}
              className={`w-full text-left px-4 cursor-pointer py-2 rounded-lg transition-colors ${
                sortBy === "name-z-a"
                  ? "bg-navy text-blue-mid"
                  : "bg-blue-mid text-navy hover:bg-blue-mid"
              }`}
            >
              {t.sortNameZA}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-border/50"></div>

        {/* Filters Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-title-md font-bold text-navy">{t.filters}</h3>
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="text-body-small text-blue-text hover:text-navy transition-colors flex items-center gap-1"
              >
                <X className="h-3 w-3" />
                {t.clearFilters}
              </button>
            )}
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h4 className="text-body-large font-semibold text-navy mb-3">{t.priceRange}</h4>
            <div className="space-y-4">
              <Slider
                value={priceRange}
                onValueChange={handlePriceRangeChange}
                min={PRICE_MIN}
                max={PRICE_MAX}
                step={PRICE_STEP}
                className="w-full"
              />
              <div className="flex items-center justify-between text-body-small text-blue-text">
                <span>{filters.minPrice || PRICE_MIN} €</span>
                <span>{filters.maxPrice || PRICE_MAX} €</span>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <button
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              className="w-full flex items-center justify-between text-body-large font-semibold text-navy mb-3"
            >
              <span>{t.categories}</span>
              {isCategoriesOpen ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </button>
            {isCategoriesOpen && (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {availableCategories.map((category) => {
                  const isChecked = filters.selectedCategories.includes(category)
                  return (
                    <label
                      key={category}
                      className="flex items-center gap-3 cursor-pointer p-2 rounded hover:bg-blue-mid transition-colors"
                    >
                      <CustomCheckbox
                        checked={isChecked}
                        onCheckedChange={() => handleCategoryToggle(category)}
                      />
                      <span className="text-body-medium text-navy">
                        {categoryLabels[category] || category}
                      </span>
                    </label>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}

