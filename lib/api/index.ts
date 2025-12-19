/**
 * API Services Index
 * Central export for all API services
 */

export * from "./client"
export * from "./types"
export * from "./services/auth.service"
export * from "./services/products.service"
export * from "./services/cart.service"
export * from "./services/customer.service"
export * from "./services/store.service"

// Re-export services for convenience
export { authService } from "./services/auth.service"
export { productsService } from "./services/products.service"
export { cartService } from "./services/cart.service"
export { customerService } from "./services/customer.service"
export { storeService } from "./services/store.service"

