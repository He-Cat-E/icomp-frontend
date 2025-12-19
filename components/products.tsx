"use client";

import { ProductCard } from "@/components/product-card";
import {
  ProductsFilters,
  type FilterState,
  type SortOption,
} from "@/components/products-filters";
import { useLanguage } from "@/lib/i18n/language-context";
import { useCategory } from "@/lib/category-context";
import type { Product } from "@/lib/products";
import {
  filterProductsByPrice,
  filterProductsByCategories,
  sortProducts,
  getAllCategories,
} from "@/lib/products";
import { useEffect, useRef, useState, useMemo } from "react";

type ProductsProps = {
  products: Product[];
};

const PRODUCTS_PER_PAGE = 10; // 2 rows × 5 products per row

export function ProductsPage({ products: initialProducts }: ProductsProps) {
  const { t } = useLanguage();
  const { searchQuery, selectedCategory, isAllProductsSelected } =
    useCategory();
  const [filters, setFilters] = useState<FilterState>({
    minPrice: "",
    maxPrice: "",
    selectedCategories: [],
  });
  const [sortBy, setSortBy] = useState<SortOption>("price-low-high");
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const observerTarget = useRef<HTMLDivElement>(null);

  // Get all available categories for filter options
  const availableCategories = getAllCategories();

  // Apply filters and sorting to products
  const products = useMemo(() => {
    let filtered = [...initialProducts];

    // Apply price filter
    filtered = filterProductsByPrice(
      filtered,
      filters.minPrice,
      filters.maxPrice
    );

    // Apply category filters
    filtered = filterProductsByCategories(filtered, filters.selectedCategories);

    // Apply sorting
    filtered = sortProducts(filtered, sortBy);

    return filtered;
  }, [initialProducts, filters, sortBy]);

  // Computer models mapping for display names
  const computerModels = [
    { label: "C64/C128", category: "c64-c128" },
    { label: "Amiga 500", category: "amiga-500" },
    { label: "Amiga 600", category: "amiga-600" },
    { label: "Amiga 1000", category: "amiga-1000" },
    { label: "Amiga 1200", category: "amiga-1200" },
    { label: "Amiga 2000/2500", category: "amiga-2000" },
    { label: "Amiga 3000(T)", category: "amiga-3000" },
    { label: "Amiga 4000(T)", category: "amiga-4000" },
  ];

  // Get category display name
  const getCategoryDisplayName = (): string => {
    // When no category is selected
    if (!selectedCategory) {
      // If "All Products" was explicitly clicked, show "All Products"
      if (isAllProductsSelected) {
        return t.allProducts;
      }
      // Otherwise, it's the initial state, show "Bestseller"
      return t.bestseller;
    }

    // Check if it's a computer model category
    const computerModel = computerModels.find(
      (model) => model.category === selectedCategory
    );
    if (computerModel) {
      // Format: "Your Computer: [model]"
      return `${t.yourComputer}: ${computerModel.label}`;
    }

    // Check if it's a main category (amiga, commodore, etc.)
    const categoryKeyMap: Record<string, keyof typeof t> = {
      amiga: "amiga",
      commodore: "commodore",
      "pc-industrial": "pcIndustrial",
      "spare-parts": "spareParts",
    };

    const categoryKey = categoryKeyMap[selectedCategory];
    if (categoryKey) {
      // Format: "For [category] Computer"
      return `${t.forCategory} ${t[categoryKey]} ${t.computer}`;
    }

    // Fallback to bestseller
    return t.bestseller;
  };

  const categoryDisplayName = getCategoryDisplayName();

  // Initialize with first page (10 products = 2 rows × 5)
  useEffect(() => {
    const initialProducts = products.slice(0, PRODUCTS_PER_PAGE);
    setDisplayedProducts(initialProducts);
    setCurrentPage(1);
  }, [products]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          const nextPage = currentPage + 1;
          const startIndex = currentPage * PRODUCTS_PER_PAGE;
          const endIndex = startIndex + PRODUCTS_PER_PAGE;
          const nextProducts = products.slice(startIndex, endIndex);

          if (nextProducts.length > 0) {
            setIsLoading(true);
            // Random loading delay between 1-3 seconds for realistic UX
            const loadingTime = Math.floor(Math.random() * 2000) + 1000; // 1000ms to 3000ms
            setTimeout(() => {
              setDisplayedProducts((prev) => [...prev, ...nextProducts]);
              setCurrentPage(nextPage);
              setIsLoading(false);
            }, loadingTime);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "200px",
      }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [currentPage, products, isLoading]);

  const hasMoreProducts = displayedProducts.length < products.length;

  return (
    <section className="bg-blue-light py-16 w-full" data-products-section>
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <h2 className="text-display-small font-bold text-navy mb-2 text-center">
          {categoryDisplayName}
        </h2>{" "}
        <div className="text-center mb-12">
          {searchQuery && (
            <p className="text-body-medium text-navy">
              Found {products.length}{" "}
              {products.length === 1 ? "product" : "products"} for "
              {searchQuery}"
            </p>
          )}
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0 order-2 lg:order-1">
            {products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-body-large text-navy-dark mb-2">
                  No products found
                  {searchQuery ? ` for "${searchQuery}"` : " in this category"}.
                </p>
                {searchQuery && (
                  <p className="text-body-medium text-blue-text opacity-70">
                    Try adjusting your search or browse all products
                  </p>
                )}
              </div>
            ) : (
              <>
                {/* Products Grid - Fully responsive with optimal column distribution */}
                <div className="grid grid-cols-1 min-[475px]:grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-8">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Filters Sidebar - Sticky on desktop */}
          <div className="order-1 lg:order-2">
            <ProductsFilters
              onFilterChange={setFilters}
              onSortChange={setSortBy}
              availableCategories={availableCategories}
            />
          </div>
        </div>
        {/* Infinite scroll trigger */}
        {hasMoreProducts && (
          <div
            ref={observerTarget}
            className="h-24 flex items-center justify-center my-6"
          >
            {isLoading ? (
              <div className="flex flex-col items-center gap-3">
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 border-4 border-navy/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-navy border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-body-medium text-navy-dark font-medium">
                  Loading more products...
                </p>
                <p className="text-body-small text-blue-text opacity-60">
                  Please wait a moment
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="w-2 h-2 bg-navy rounded-full animate-bounce"></div>
                <p className="text-body-medium text-navy-dark opacity-60">
                  Scroll for more products
                </p>
              </div>
            )}
          </div>
        )}
        {/* End of products message */}
        {!hasMoreProducts && displayedProducts.length > 0 && (
          <div className="text-center py-8">
            <p className="text-body-medium text-navy-dark opacity-70">
              All {products.length} products displayed
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
