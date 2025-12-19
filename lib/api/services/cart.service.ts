/**
 * Cart Service
 * Handles all cart-related API calls using Medusa Store API
 */

import { storeApi } from "../client"
import type { MedusaCart, MedusaCartItem, MedusaAddress } from "../types"

export type CreateCartRequest = {
  region_id?: string
  country_code?: string
  items?: Array<{
    variant_id: string
    quantity: number
  }>
  sales_channel_id?: string
  context?: Record<string, unknown>
}

export type CreateCartResponse = {
  cart: MedusaCart
}

export type UpdateCartRequest = {
  region_id?: string
  country_code?: string
  email?: string
  sales_channel_id?: string
  metadata?: Record<string, unknown>
}

export type AddCartLineItemRequest = {
  variant_id: string
  quantity: number
  metadata?: Record<string, unknown>
}

export type UpdateCartLineItemRequest = {
  quantity: number
  metadata?: Record<string, unknown>
}

export type SetPaymentSessionRequest = {
  provider_id: string
}

export type AddShippingMethodRequest = {
  option_id: string
  data?: Record<string, unknown>
}

export type CompleteCartRequest = {
  payment_session?: {
    provider_id: string
  }
}

export type CompleteCartResponse =
  | {
      type: "order"
      order: {
        id: string
        status: string
        fulfillment_status: string
        payment_status: string
      }
    }
  | {
      type: "cart"
      cart: MedusaCart
    }

export const cartService = {
  /**
   * Create a new cart
   */
  create: async (data?: CreateCartRequest): Promise<CreateCartResponse> => {
    return storeApi.post<CreateCartResponse>("/carts", data)
  },

  /**
   * Get a cart by ID
   */
  retrieve: async (id: string): Promise<{ cart: MedusaCart }> => {
    return storeApi.get<{ cart: MedusaCart }>(`/carts/${id}`)
  },

  /**
   * Update cart
   */
  update: async (id: string, data: UpdateCartRequest): Promise<{ cart: MedusaCart }> => {
    return storeApi.post<{ cart: MedusaCart }>(`/carts/${id}`, data)
  },

  /**
   * Add line item to cart
   */
  addLineItem: async (id: string, data: AddCartLineItemRequest): Promise<{ cart: MedusaCart }> => {
    return storeApi.post<{ cart: MedusaCart }>(`/carts/${id}/line-items`, data)
  },

  /**
   * Update line item in cart
   */
  updateLineItem: async (
    id: string,
    lineItemId: string,
    data: UpdateCartLineItemRequest
  ): Promise<{ cart: MedusaCart }> => {
    return storeApi.post<{ cart: MedusaCart }>(`/carts/${id}/line-items/${lineItemId}`, data)
  },

  /**
   * Remove line item from cart
   */
  removeLineItem: async (id: string, lineItemId: string): Promise<{ cart: MedusaCart }> => {
    return storeApi.delete<{ cart: MedusaCart }>(`/carts/${id}/line-items/${lineItemId}`)
  },

  /**
   * Add shipping address to cart
   */
  addShippingAddress: async (
    id: string,
    address: MedusaAddress
  ): Promise<{ cart: MedusaCart }> => {
    return storeApi.post<{ cart: MedusaCart }>(`/carts/${id}`, {
      shipping_address: address,
    })
  },

  /**
   * Add billing address to cart
   */
  addBillingAddress: async (
    id: string,
    address: MedusaAddress
  ): Promise<{ cart: MedusaCart }> => {
    return storeApi.post<{ cart: MedusaCart }>(`/carts/${id}`, {
      billing_address: address,
    })
  },

  /**
   * Add shipping method to cart
   */
  addShippingMethod: async (
    id: string,
    data: AddShippingMethodRequest
  ): Promise<{ cart: MedusaCart }> => {
    return storeApi.post<{ cart: MedusaCart }>(`/carts/${id}/shipping-methods`, data)
  },

  /**
   * Set payment session
   */
  setPaymentSession: async (
    id: string,
    data: SetPaymentSessionRequest
  ): Promise<{ cart: MedusaCart }> => {
    return storeApi.post<{ cart: MedusaCart }>(`/carts/${id}/payment-sessions`, data)
  },

  /**
   * Complete cart (create order)
   */
  complete: async (id: string, data?: CompleteCartRequest): Promise<CompleteCartResponse> => {
    return storeApi.post<CompleteCartResponse>(`/carts/${id}/complete`, data)
  },

  /**
   * Delete cart
   */
  delete: async (id: string): Promise<void> => {
    return storeApi.delete<void>(`/carts/${id}`)
  },
}

