export type ProductCategory = 
  | "amiga"
  | "commodore"
  | "pc-industrial"
  | "spare-parts"
  | "c64-c128"
  | "amiga-500"
  | "amiga-600"
  | "amiga-1000"
  | "amiga-1200"
  | "amiga-2000"
  | "amiga-3000"
  | "amiga-4000"

export interface Product {
  id: number
  name: string
  price: string
  image: string
  badge?: string
  category: ProductCategory[]
  description?: string
}

export const products: Product[] = [
  // Amiga Category Products
  {
    id: 1,
    name: "ACA1234",
    price: "195,99 €",
    image: "/retro-computer-circuit-board-blue.jpg",
    category: ["amiga", "amiga-1200"],
    description: "The ACA1234 is a high-performance accelerator card for the Amiga 1200. It features a powerful processor upgrade that significantly enhances the computing capabilities of your Amiga system. This card is designed with precision engineering and offers excellent compatibility with a wide range of Amiga software. The ACA1234 provides substantial performance improvements for both productivity and gaming applications, making it an essential upgrade for serious Amiga enthusiasts. With its robust construction and reliable operation, this accelerator card represents the pinnacle of Amiga hardware development. The card includes advanced features such as memory management, cache optimization, and enhanced graphics capabilities that bring your classic Amiga system into the modern era while maintaining full backward compatibility with legacy software.",
  },
  {
    id: 2,
    name: "ACA1221LC",
    price: "130,00 €",
    image: "/amiga-expansion-card-red-pcb.jpg",
    category: ["amiga", "amiga-1200"],
  },
  {
    id: 3,
    name: "ACA1721 around the world Lizenz",
    price: "40,00 €",
    image: "/yellow-circular-license-badge.jpg",
    badge: "1",
    category: ["amiga"],
  },
  {
    id: 4,
    name: "ACA1211",
    price: "84,00 €",
    image: "/red-computer-expansion-card.jpg",
    category: ["amiga", "amiga-1200"],
  },
  {
    id: 5,
    name: "A604n",
    price: "33,42 €",
    image: "/amiga-600-adapter-connector.jpg",
    category: ["amiga", "amiga-600"],
  },
  {
    id: 6,
    name: "A512",
    price: "26,21 €",
    image: "/amiga-512-expansion-card.jpg",
    category: ["amiga", "amiga-500", "amiga-600"],
  },
  {
    id: 7,
    name: "ACA500plus",
    price: "149,00 €",
    image: "/retro-computer-circuit-board-blue.jpg",
    category: ["amiga", "amiga-500"],
  },
  {
    id: 8,
    name: "ACA1233n",
    price: "179,99 €",
    image: "/amiga-expansion-card-red-pcb.jpg",
    category: ["amiga", "amiga-1200"],
  },
  {
    id: 9,
    name: "ACA630",
    price: "249,00 €",
    image: "/red-computer-expansion-card.jpg",
    category: ["amiga", "amiga-600"],
  },
  {
    id: 10,
    name: "ACA500",
    price: "129,00 €",
    image: "/amiga-512-expansion-card.jpg",
    category: ["amiga", "amiga-500"],
  },
  {
    id: 11,
    name: "ACA1221",
    price: "119,00 €",
    image: "/retro-computer-circuit-board-blue.jpg",
    category: ["amiga", "amiga-1200"],
  },
  {
    id: 12,
    name: "ACA500plus Bundle",
    price: "199,00 €",
    image: "/amiga-expansion-card-red-pcb.jpg",
    badge: "New",
    category: ["amiga", "amiga-500"],
  },
  {
    id: 13,
    name: "ACA1233",
    price: "169,99 €",
    image: "/red-computer-expansion-card.jpg",
    category: ["amiga", "amiga-1200"],
  },
  {
    id: 14,
    name: "ACA500plus 128MB",
    price: "179,00 €",
    image: "/amiga-600-adapter-connector.jpg",
    category: ["amiga", "amiga-500"],
  },
  {
    id: 15,
    name: "ACA1221LC 128MB",
    price: "149,00 €",
    image: "/amiga-512-expansion-card.jpg",
    category: ["amiga", "amiga-1200"],
  },
  {
    id: 16,
    name: "ACA1000",
    price: "299,00 €",
    image: "/retro-computer-circuit-board-blue.jpg",
    category: ["amiga", "amiga-1000"],
  },
  {
    id: 17,
    name: "ACA2000",
    price: "349,00 €",
    image: "/amiga-expansion-card-red-pcb.jpg",
    category: ["amiga", "amiga-2000"],
  },
  {
    id: 18,
    name: "ACA3000",
    price: "399,00 €",
    image: "/red-computer-expansion-card.jpg",
    category: ["amiga", "amiga-3000"],
  },
  {
    id: 19,
    name: "ACA4000",
    price: "449,00 €",
    image: "/amiga-512-expansion-card.jpg",
    category: ["amiga", "amiga-4000"],
  },
  {
    id: 20,
    name: "ACA500plus 256MB",
    price: "219,00 €",
    image: "/amiga-600-adapter-connector.jpg",
    category: ["amiga", "amiga-500"],
  },

  // Commodore Category Products
  {
    id: 21,
    name: "C64 Reloaded MK2",
    price: "199,00 €",
    image: "/retro-computer-circuit-board-blue.jpg",
    category: ["commodore", "c64-c128"],
  },
  {
    id: 22,
    name: "C64 Reloaded MK1",
    price: "149,00 €",
    image: "/amiga-expansion-card-red-pcb.jpg",
    category: ["commodore", "c64-c128"],
  },
  {
    id: 23,
    name: "C128 Reloaded",
    price: "249,00 €",
    image: "/red-computer-expansion-card.jpg",
    category: ["commodore", "c64-c128"],
  },
  {
    id: 24,
    name: "C64 Reloaded MK2 Bundle",
    price: "279,00 €",
    image: "/amiga-512-expansion-card.jpg",
    badge: "Bundle",
    category: ["commodore", "c64-c128"],
  },
  {
    id: 25,
    name: "C64 Reloaded MK2 256KB",
    price: "229,00 €",
    image: "/amiga-600-adapter-connector.jpg",
    category: ["commodore", "c64-c128"],
  },
  {
    id: 26,
    name: "C128 Reloaded Bundle",
    price: "329,00 €",
    image: "/retro-computer-circuit-board-blue.jpg",
    category: ["commodore", "c64-c128"],
  },

  // PC/Industrial Category Products
  {
    id: 27,
    name: "X-Surf 100",
    price: "89,00 €",
    image: "/amiga-expansion-card-red-pcb.jpg",
    category: ["pc-industrial"],
  },
  {
    id: 28,
    name: "X-Surf 3cc",
    price: "129,00 €",
    image: "/red-computer-expansion-card.jpg",
    category: ["pc-industrial"],
  },
  {
    id: 29,
    name: "X-Surf 100 Bundle",
    price: "119,00 €",
    image: "/amiga-512-expansion-card.jpg",
    badge: "Bundle",
    category: ["pc-industrial"],
  },
  {
    id: 30,
    name: "X-Surf 3cc Bundle",
    price: "159,00 €",
    image: "/amiga-600-adapter-connector.jpg",
    category: ["pc-industrial"],
  },
  {
    id: 31,
    name: "X-Surf 100 Pro",
    price: "149,00 €",
    image: "/retro-computer-circuit-board-blue.jpg",
    category: ["pc-industrial"],
  },
  {
    id: 32,
    name: "X-Surf 3cc Pro",
    price: "189,00 €",
    image: "/amiga-expansion-card-red-pcb.jpg",
    category: ["pc-industrial"],
  },

  // Spare Parts Category Products
  {
    id: 33,
    name: "Amiga 1200 Keyboard",
    price: "49,00 €",
    image: "/red-computer-expansion-card.jpg",
    category: ["spare-parts", "amiga-1200"],
  },
  {
    id: 34,
    name: "Amiga 500 Keyboard",
    price: "39,00 €",
    image: "/amiga-512-expansion-card.jpg",
    category: ["spare-parts", "amiga-500"],
  },
  {
    id: 35,
    name: "Amiga 600 Keyboard",
    price: "44,00 €",
    image: "/amiga-600-adapter-connector.jpg",
    category: ["spare-parts", "amiga-600"],
  },
  {
    id: 36,
    name: "C64 Keyboard",
    price: "29,00 €",
    image: "/retro-computer-circuit-board-blue.jpg",
    category: ["spare-parts", "c64-c128"],
  },
  {
    id: 37,
    name: "Amiga 1200 Case",
    price: "79,00 €",
    image: "/amiga-expansion-card-red-pcb.jpg",
    category: ["spare-parts", "amiga-1200"],
  },
  {
    id: 38,
    name: "Amiga 500 Case",
    price: "69,00 €",
    image: "/red-computer-expansion-card.jpg",
    category: ["spare-parts", "amiga-500"],
  },
  {
    id: 39,
    name: "Amiga 600 Case",
    price: "74,00 €",
    image: "/amiga-512-expansion-card.jpg",
    category: ["spare-parts", "amiga-600"],
  },
  {
    id: 40,
    name: "C64 Case",
    price: "59,00 €",
    image: "/amiga-600-adapter-connector.jpg",
    category: ["spare-parts", "c64-c128"],
  },
  {
    id: 41,
    name: "Amiga 1200 Power Supply",
    price: "34,00 €",
    image: "/retro-computer-circuit-board-blue.jpg",
    category: ["spare-parts", "amiga-1200"],
  },
  {
    id: 42,
    name: "Amiga 500 Power Supply",
    price: "29,00 €",
    image: "/amiga-expansion-card-red-pcb.jpg",
    category: ["spare-parts", "amiga-500"],
  },
  {
    id: 43,
    name: "Amiga 600 Power Supply",
    price: "32,00 €",
    image: "/red-computer-expansion-card.jpg",
    category: ["spare-parts", "amiga-600"],
  },
  {
    id: 44,
    name: "C64 Power Supply",
    price: "24,00 €",
    image: "/amiga-512-expansion-card.jpg",
    category: ["spare-parts", "c64-c128"],
  },
]

/**
 * Filter products by category
 * @param category - The category to filter by (null for all products)
 * @returns Filtered products array
 */
export function getProductsByCategory(category: ProductCategory | null): Product[] {
  if (!category) {
    return products
  }
  return products.filter((product) => product.category.includes(category))
}

/**
 * Filter products by search query
 * @param products - Products array to filter
 * @param query - Search query string
 * @returns Filtered products array
 */
export function filterProductsBySearch(products: Product[], query: string): Product[] {
  if (!query.trim()) {
    return products
  }
  
  const lowerQuery = query.toLowerCase().trim()
  return products.filter((product) => 
    product.name.toLowerCase().includes(lowerQuery)
  )
}

/**
 * Extract numeric price from price string (e.g., "195,99 €" -> 195.99)
 */
function extractPrice(priceString: string): number {
  const cleaned = priceString.replace(/[^\d,]/g, "").replace(",", ".")
  return parseFloat(cleaned) || 0
}

/**
 * Filter products by price range
 * @param products - Products array to filter
 * @param minPrice - Minimum price (empty string for no minimum)
 * @param maxPrice - Maximum price (empty string for no maximum)
 * @returns Filtered products array
 */
export function filterProductsByPrice(
  products: Product[],
  minPrice: string,
  maxPrice: string
): Product[] {
  let filtered = products

  if (minPrice) {
    const min = parseFloat(minPrice)
    if (!isNaN(min)) {
      filtered = filtered.filter((product) => extractPrice(product.price) >= min)
    }
  }

  if (maxPrice) {
    const max = parseFloat(maxPrice)
    if (!isNaN(max)) {
      filtered = filtered.filter((product) => extractPrice(product.price) <= max)
    }
  }

  return filtered
}

/**
 * Filter products by categories
 * @param products - Products array to filter
 * @param categories - Array of categories to filter by
 * @returns Filtered products array
 */
export function filterProductsByCategories(
  products: Product[],
  categories: ProductCategory[]
): Product[] {
  if (categories.length === 0) {
    return products
  }

  return products.filter((product) =>
    categories.some((category) => product.category.includes(category))
  )
}

/**
 * Sort products
 * @param products - Products array to sort
 * @param sortBy - Sort option
 * @returns Sorted products array
 */
export function sortProducts(products: Product[], sortBy: "price-low-high" | "price-high-low" | "name-a-z" | "name-z-a"): Product[] {
  const sorted = [...products]

  switch (sortBy) {
    case "price-low-high":
      return sorted.sort((a, b) => extractPrice(a.price) - extractPrice(b.price))
    case "price-high-low":
      return sorted.sort((a, b) => extractPrice(b.price) - extractPrice(a.price))
    case "name-a-z":
      return sorted.sort((a, b) => a.name.localeCompare(b.name))
    case "name-z-a":
      return sorted.sort((a, b) => b.name.localeCompare(a.name))
    default:
      return sorted
  }
}

/**
 * Get all unique categories from products
 * @returns Array of unique product categories
 */
export function getAllCategories(): ProductCategory[] {
  const categorySet = new Set<ProductCategory>()
  products.forEach((product) => {
    product.category.forEach((cat) => categorySet.add(cat))
  })
  return Array.from(categorySet).sort()
}

/**
 * Get product by ID
 * @param id - Product ID
 * @returns Product or undefined if not found
 */
export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id)
}

/**
 * Get previous product
 * @param currentId - Current product ID
 * @returns Previous product or undefined
 */
export function getPreviousProduct(currentId: number): Product | undefined {
  const currentIndex = products.findIndex((p) => p.id === currentId)
  if (currentIndex <= 0) return undefined
  return products[currentIndex - 1]
}

/**
 * Get next product
 * @param currentId - Current product ID
 * @returns Next product or undefined
 */
export function getNextProduct(currentId: number): Product | undefined {
  const currentIndex = products.findIndex((p) => p.id === currentId)
  if (currentIndex === -1 || currentIndex >= products.length - 1) return undefined
  return products[currentIndex + 1]
}

/**
 * Get related products based on shared categories
 * @param currentProduct - Current product
 * @param limit - Maximum number of related products to return (default: 4)
 * @returns Array of related products
 */
export function getRelatedProducts(currentProduct: Product, limit: number = 4): Product[] {
  // Find products that share at least one category with the current product
  const related = products.filter(
    (product) =>
      product.id !== currentProduct.id &&
      product.category.some((cat) => currentProduct.category.includes(cat))
  )

  // Sort by number of shared categories (more shared categories first)
  const sorted = related.sort((a, b) => {
    const aShared = a.category.filter((cat) => currentProduct.category.includes(cat)).length
    const bShared = b.category.filter((cat) => currentProduct.category.includes(cat)).length
    return bShared - aShared
  })

  return sorted.slice(0, limit)
}

