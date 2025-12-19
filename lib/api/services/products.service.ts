/**
 * Products Service
 * Handles all product-related API calls using Medusa Store API
 */

import { storeApi } from "../client"
import type {
  MedusaProduct,
  MedusaProductCategory,
  MedusaCollection,
  MedusaRegion,
} from "../types"

export type ProductsListParams = {
  q?: string // Search query
  limit?: number
  offset?: number
  expand?: string
  fields?: string
  order?: string
  category_id?: string[]
  collection_id?: string[]
  tags?: string[]
  type_id?: string[]
  created_at?: {
    lt?: string
    gt?: string
    lte?: string
    gte?: string
  }
  updated_at?: {
    lt?: string
    gt?: string
    lte?: string
    gte?: string
  }
}

export type ProductsListResponse = {
  products: MedusaProduct[]
  count: number
  offset: number
  limit: number
}

export type ProductResponse = {
  product: MedusaProduct
}

export type CategoriesListResponse = {
  product_categories: MedusaProductCategory[]
  count: number
  offset: number
  limit: number
}

export type CollectionsListResponse = {
  collections: MedusaCollection[]
  count: number
  offset: number
  limit: number
}

export const productsService = {
  /**
   * List all products with filters
   */
  list: async (params?: ProductsListParams): Promise<ProductsListResponse> => {
    return storeApi.get<ProductsListResponse>("/products", params)
  },

  /**
   * Get a single product by ID
   */
  retrieve: async (id: string, expand?: string): Promise<ProductResponse> => {
    const params = expand ? { expand } : undefined
    return storeApi.get<ProductResponse>(`/products/${id}`, params)
  },

  /**
   * Search products
   */
  search: async (query: string, params?: Omit<ProductsListParams, "q">): Promise<ProductsListResponse> => {
    return storeApi.get<ProductsListResponse>("/products", { ...params, q: query })
  },

  /**
   * List all product categories
   */
  listCategories: async (params?: {
    limit?: number
    offset?: number
    expand?: string
    fields?: string
    parent_category_id?: string
    is_internal?: boolean
    is_active?: boolean
    include_descendants_tree?: boolean
  }): Promise<CategoriesListResponse> => {
    return storeApi.get<CategoriesListResponse>("/product-categories", params)
  },

  /**
   * Get a single product category
   */
  getCategory: async (id: string): Promise<{ product_category: MedusaProductCategory }> => {
    return storeApi.get<{ product_category: MedusaProductCategory }>(`/product-categories/${id}`)
  },

  /**
   * List all collections
   */
  listCollections: async (params?: {
    limit?: number
    offset?: number
    expand?: string
    fields?: string
  }): Promise<CollectionsListResponse> => {
    return storeApi.get<CollectionsListResponse>("/collections", params)
  },

  /**
   * Get a single collection with products
   */
  getCollection: async (id: string): Promise<{ collection: MedusaCollection }> => {
    return storeApi.get<{ collection: MedusaCollection }>(`/collections/${id}`)
  },
}

