/**
 * Base API Client for Medusa Backend
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000"
const PUBLISHABLE_API_KEY =
  process.env.NEXT_PUBLIC_PUBLISHABLE_API_KEY ||
  "pk_b2d7fd9eeca1571a5a5e6bca1592eecb73e5c4bf10e8848e97c4838d5e01a2c7"

export type ApiError = {
  message: string
  code?: string
  type?: string
}

export class ApiClientError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
    public type?: string
  ) {
    super(message)
    this.name = "ApiClientError"
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  headers?: Record<string, string>
  body?: unknown
  params?: Record<string, string | number | boolean | undefined>
  requiresAuth?: boolean
  includePublishableKey?: boolean // Whether to include publishable API key (for store endpoints)
}

/**
 * Get authentication token from localStorage
 */
function getAuthToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("auth_token")
}

/**
 * Build query string from params
 */
function buildQueryString(params: Record<string, string | number | boolean | undefined>): string {
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value))
    }
  })
  const queryString = searchParams.toString()
  return queryString ? `?${queryString}` : ""
}

/**
 * Base API client function
 */
export async function apiClient<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const {
    method = "GET",
    headers = {},
    body,
    params,
    requiresAuth = false,
    includePublishableKey = false,
  } = options

  // Build URL
  const url = `${API_URL}${endpoint}${params ? buildQueryString(params) : ""}`

  // Prepare headers
  const requestHeaders: HeadersInit = {
    "Content-Type": "application/json",
    ...headers,
  }

  // Add publishable API key if required (for store endpoints)
  if (includePublishableKey && PUBLISHABLE_API_KEY) {
    requestHeaders["x-publishable-api-key"] = PUBLISHABLE_API_KEY
  }

  // Add auth token if required
  if (requiresAuth) {
    const token = getAuthToken()
    if (token) {
      requestHeaders["Authorization"] = `Bearer ${token}`
    }
  }

  // Prepare request config
  const config: RequestInit = {
    method,
    headers: requestHeaders,
  }

  // Add body for non-GET requests
  if (body && method !== "GET") {
    config.body = JSON.stringify(body)
  }

  try {
    const response = await fetch(url, config)

    // Handle non-JSON responses
    const contentType = response.headers.get("content-type")
    if (!contentType?.includes("application/json")) {
      if (!response.ok) {
        throw new ApiClientError(
          `Request failed with status ${response.status}`,
          response.status
        )
      }
      return (await response.text()) as T
    }

    const data = await response.json()

    // Handle errors
    if (!response.ok) {
      const error: ApiError = data.message
        ? data
        : { message: `Request failed with status ${response.status}` }

      throw new ApiClientError(
        error.message,
        response.status,
        error.code,
        error.type
      )
    }

    return data as T
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error
    }

    // Network or other errors
    throw new ApiClientError(
      error instanceof Error ? error.message : "An unexpected error occurred",
      0
    )
  }
}

/**
 * Store API client (for public store endpoints)
 */
export const storeApi = {
  get: <T>(endpoint: string, params?: RequestOptions["params"], requiresAuth = false) =>
    apiClient<T>(`/store${endpoint}`, {
      method: "GET",
      params,
      requiresAuth,
      includePublishableKey: true,
    }),
  
  post: <T>(endpoint: string, body?: unknown, requiresAuth = false) =>
    apiClient<T>(`/store${endpoint}`, {
      method: "POST",
      body,
      requiresAuth,
      includePublishableKey: true,
    }),
  
  put: <T>(endpoint: string, body?: unknown, requiresAuth = false) =>
    apiClient<T>(`/store${endpoint}`, {
      method: "PUT",
      body,
      requiresAuth,
      includePublishableKey: true,
    }),
  
  patch: <T>(endpoint: string, body?: unknown, requiresAuth = false) =>
    apiClient<T>(`/store${endpoint}`, {
      method: "PATCH",
      body,
      requiresAuth,
      includePublishableKey: true,
    }),
  
  delete: <T>(endpoint: string, requiresAuth = false) =>
    apiClient<T>(`/store${endpoint}`, {
      method: "DELETE",
      requiresAuth,
      includePublishableKey: true,
    }),
}

/**
 * Admin API client (for admin endpoints)
 */
export const adminApi = {
  get: <T>(endpoint: string, params?: RequestOptions["params"]) =>
    apiClient<T>(`/admin${endpoint}`, { method: "GET", params, requiresAuth: true }),
  
  post: <T>(endpoint: string, body?: unknown) =>
    apiClient<T>(`/admin${endpoint}`, { method: "POST", body, requiresAuth: true }),
  
  put: <T>(endpoint: string, body?: unknown) =>
    apiClient<T>(`/admin${endpoint}`, { method: "PUT", body, requiresAuth: true }),
  
  patch: <T>(endpoint: string, body?: unknown) =>
    apiClient<T>(`/admin${endpoint}`, { method: "PATCH", body, requiresAuth: true }),
  
  delete: <T>(endpoint: string) =>
    apiClient<T>(`/admin${endpoint}`, { method: "DELETE", requiresAuth: true }),
}

/**
 * Custom API client (for custom routes under /store/custom)
 * These routes also need the publishable API key
 */
export const customApi = {
  get: <T>(endpoint: string, params?: RequestOptions["params"], requiresAuth = false) =>
    apiClient<T>(endpoint, {
      method: "GET",
      params,
      requiresAuth,
      includePublishableKey: true,
    }),
  
  post: <T>(endpoint: string, body?: unknown, requiresAuth = false) =>
    apiClient<T>(endpoint, {
      method: "POST",
      body,
      requiresAuth,
      includePublishableKey: true,
    }),
  
  put: <T>(endpoint: string, body?: unknown, requiresAuth = false) =>
    apiClient<T>(endpoint, {
      method: "PUT",
      body,
      requiresAuth,
      includePublishableKey: true,
    }),
  
  patch: <T>(endpoint: string, body?: unknown, requiresAuth = false) =>
    apiClient<T>(endpoint, {
      method: "PATCH",
      body,
      requiresAuth,
      includePublishableKey: true,
    }),
  
  delete: <T>(endpoint: string, requiresAuth = false) =>
    apiClient<T>(endpoint, {
      method: "DELETE",
      requiresAuth,
      includePublishableKey: true,
    }),
}

