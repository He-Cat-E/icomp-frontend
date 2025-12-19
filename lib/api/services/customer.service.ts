/**
 * Customer Service
 * Handles all customer-related API calls using Medusa Store API
 */

import { storeApi } from "../client"
import type { MedusaCustomer, MedusaAddress } from "../types"

export type CustomerResponse = {
  customer: MedusaCustomer
}

export type UpdateCustomerRequest = {
  first_name?: string
  last_name?: string
  phone?: string
  metadata?: Record<string, unknown>
}

export type AddAddressRequest = Omit<MedusaAddress, "id" | "created_at" | "updated_at">

export type UpdateAddressRequest = Partial<AddAddressRequest>

export type AddressResponse = {
  address: MedusaAddress
}

export const customerService = {
  /**
   * Get current customer (requires authentication)
   */
  retrieve: async (): Promise<CustomerResponse> => {
    return storeApi.get<CustomerResponse>("/customers/me", undefined, true)
  },

  /**
   * Update current customer
   */
  update: async (data: UpdateCustomerRequest): Promise<CustomerResponse> => {
    return storeApi.post<CustomerResponse>("/customers/me", data, true)
  },

  /**
   * Add address to customer
   */
  addAddress: async (data: AddAddressRequest): Promise<AddressResponse> => {
    return storeApi.post<AddressResponse>("/customers/me/addresses", data, true)
  },

  /**
   * Update customer address
   */
  updateAddress: async (
    addressId: string,
    data: UpdateAddressRequest
  ): Promise<AddressResponse> => {
    return storeApi.post<AddressResponse>(`/customers/me/addresses/${addressId}`, data, true)
  },

  /**
   * Delete customer address
   */
  deleteAddress: async (addressId: string): Promise<void> => {
    return storeApi.delete<void>(`/customers/me/addresses/${addressId}`, true)
  },
}

