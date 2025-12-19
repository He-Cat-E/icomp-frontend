/**
 * Store Service
 * Handles store-related API calls using Medusa Store API
 */

import { storeApi } from "../client"
import type { MedusaStore, MedusaRegion, MedusaCurrency } from "../types"

export type StoreResponse = {
  store: MedusaStore
}

export type RegionsListResponse = {
  regions: MedusaRegion[]
  count: number
  offset: number
  limit: number
}

export type RegionResponse = {
  region: MedusaRegion
}

export const storeService = {
  /**
   * Get store information
   */
  retrieve: async (): Promise<StoreResponse> => {
    return storeApi.get<StoreResponse>("/store")
  },

  /**
   * List all regions
   */
  listRegions: async (params?: {
    limit?: number
    offset?: number
    expand?: string
    fields?: string
  }): Promise<RegionsListResponse> => {
    return storeApi.get<RegionsListResponse>("/regions", params)
  },

  /**
   * Get a single region
   */
  getRegion: async (id: string): Promise<RegionResponse> => {
    return storeApi.get<RegionResponse>(`/regions/${id}`)
  },
}

