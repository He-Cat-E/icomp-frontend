/**
 * Common Medusa API Types
 */

export type MedusaProduct = {
  id: string
  title: string
  description?: string
  handle: string
  is_giftcard: boolean
  status: "draft" | "proposed" | "published" | "rejected"
  images: MedusaProductImage[]
  options: MedusaProductOption[]
  variants: MedusaProductVariant[]
  tags: MedusaProductTag[]
  type?: MedusaProductType
  collection?: MedusaCollection
  categories?: MedusaProductCategory[]
  created_at: string
  updated_at: string
  metadata?: Record<string, unknown>
}

export type MedusaProductImage = {
  id: string
  url: string
  created_at: string
  updated_at: string
  metadata?: Record<string, unknown>
}

export type MedusaProductOption = {
  id: string
  title: string
  values: MedusaProductOptionValue[]
  created_at: string
  updated_at: string
}

export type MedusaProductOptionValue = {
  id: string
  value: string
  created_at: string
  updated_at: string
}

export type MedusaProductVariant = {
  id: string
  title: string
  product_id: string
  sku?: string
  barcode?: string
  ean?: string
  upc?: string
  inventory_quantity: number
  allow_backorder: boolean
  manage_inventory: boolean
  hs_code?: string
  origin_country?: string
  mid_code?: string
  material?: string
  weight?: number
  length?: number
  height?: number
  width?: number
  options: Record<string, string>
  prices: MedusaPrice[]
  created_at: string
  updated_at: string
  metadata?: Record<string, unknown>
}

export type MedusaPrice = {
  id: string
  currency_code: string
  amount: number
  min_quantity?: number
  max_quantity?: number
  price_list_id?: string
  variant_id: string
  region_id?: string
  created_at: string
  updated_at: string
}

export type MedusaProductTag = {
  id: string
  value: string
  created_at: string
  updated_at: string
}

export type MedusaProductType = {
  id: string
  value: string
  created_at: string
  updated_at: string
}

export type MedusaCollection = {
  id: string
  title: string
  handle: string
  created_at: string
  updated_at: string
  metadata?: Record<string, unknown>
}

export type MedusaProductCategory = {
  id: string
  name: string
  description?: string
  handle: string
  is_active: boolean
  is_internal: boolean
  parent_category_id?: string
  parent_category?: MedusaProductCategory
  category_children: MedusaProductCategory[]
  created_at: string
  updated_at: string
}

export type MedusaCart = {
  id: string
  region_id: string
  customer_id?: string
  email?: string
  currency_code: string
  items: MedusaCartItem[]
  shipping_address?: MedusaAddress
  billing_address?: MedusaAddress
  shipping_methods: MedusaShippingMethod[]
  payment_sessions: MedusaPaymentSession[]
  payment?: MedusaPayment
  discounts: MedusaDiscount[]
  gift_cards: MedusaGiftCard[]
  subtotal: number
  discount_total: number
  shipping_total: number
  tax_total: number
  total: number
  created_at: string
  updated_at: string
  metadata?: Record<string, unknown>
}

export type MedusaCartItem = {
  id: string
  cart_id: string
  variant_id: string
  variant: MedusaProductVariant
  quantity: number
  unit_price: number
  created_at: string
  updated_at: string
  metadata?: Record<string, unknown>
}

export type MedusaAddress = {
  id: string
  first_name: string
  last_name: string
  company?: string
  address_1: string
  address_2?: string
  city: string
  country_code: string
  province?: string
  postal_code: string
  phone?: string
  metadata?: Record<string, unknown>
}

export type MedusaShippingMethod = {
  id: string
  shipping_option_id: string
  amount: number
  data: Record<string, unknown>
  tax_lines: MedusaTaxLine[]
  created_at: string
  updated_at: string
}

export type MedusaTaxLine = {
  id: string
  description?: string
  code?: string
  rate: number
  provider_id?: string
  created_at: string
  updated_at: string
}

export type MedusaPaymentSession = {
  id: string
  provider_id: string
  amount: number
  status: "pending" | "authorized" | "requires_more" | "error"
  data: Record<string, unknown>
  created_at: string
  updated_at: string
}

export type MedusaPayment = {
  id: string
  amount: number
  currency_code: string
  provider_id: string
  data: Record<string, unknown>
  created_at: string
  updated_at: string
}

export type MedusaDiscount = {
  id: string
  code: string
  is_dynamic: boolean
  is_disabled: boolean
  starts_at?: string
  ends_at?: string
  created_at: string
  updated_at: string
}

export type MedusaGiftCard = {
  id: string
  code: string
  value: number
  balance: number
  region_id: string
  created_at: string
  updated_at: string
}

export type MedusaCustomer = {
  id: string
  email: string
  first_name?: string
  last_name?: string
  phone?: string
  billing_address_id?: string
  billing_address?: MedusaAddress
  shipping_addresses: MedusaAddress[]
  created_at: string
  updated_at: string
  metadata?: Record<string, unknown>
}

export type MedusaRegion = {
  id: string
  name: string
  currency_code: string
  tax_rate: number
  tax_code?: string
  countries: MedusaCountry[]
  created_at: string
  updated_at: string
}

export type MedusaCountry = {
  id: string
  iso_2: string
  iso_3: string
  num_code: string
  name: string
  display_name: string
  region_id: string
}

export type MedusaStore = {
  id: string
  name: string
  default_currency_code: string
  currencies: MedusaCurrency[]
  swap_link_template?: string
  payment_link_template?: string
  invite_link_template?: string
  created_at: string
  updated_at: string
  metadata?: Record<string, unknown>
}

export type MedusaCurrency = {
  code: string
  name: string
  symbol: string
  symbol_native: string
}

