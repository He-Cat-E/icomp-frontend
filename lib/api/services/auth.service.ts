/**
 * Authentication Service
 * Handles all authentication-related API calls
 */

import { customApi } from "../client"

export type RegisterRequest = {
  username?: string
  email: string
  password: string
  firstName: string
  lastName: string
}

export type RegisterResponse = {
  message: string
  customer_id: string
  verification_token?: string // Only in dev, remove in production
}

export type LoginRequest = {
  identifier: string // username or email
  password: string
}

export type LoginResponse = {
  customer: {
    id: string
    email: string
    first_name?: string
    last_name?: string
  }
  token: string
}

export type VerifyEmailRequest = {
  token: string
}

export type VerifyEmailResponse = {
  customer_id: string
  message: string
}

export type CompleteRegistrationRequest = {
  customer_id: string
  billing: AddressData
  shipping: AddressData
  shippingSameAsBilling: boolean
  mobilePhone: string
  landline?: string
}

export type AddressData = {
  company?: string
  country: string
  street: string
  houseNumber: string
  flatNumber?: string
  postalCode: string
  city: string
  state: string
}

export type CompleteRegistrationResponse = {
  customer: {
    id: string
    email: string
  }
  message: string
}

export type ForgotPasswordRequest = {
  email: string
}

export type ForgotPasswordResponse = {
  message: string
}

export type ResetPasswordRequest = {
  token: string
  password: string
}

export type ResetPasswordResponse = {
  message: string
}

export const authService = {
  /**
   * Register a new customer
   */
  register: async (data: RegisterRequest): Promise<RegisterResponse> => {
    return customApi.post<RegisterResponse>("/store/custom/auth/register", data)
  },

  /**
   * Login customer
   */
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    return customApi.post<LoginResponse>("/store/custom/auth/login", data)
  },

  /**
   * Verify email with token
   */
  verifyEmail: async (token: string): Promise<VerifyEmailResponse> => {
    const response = await customApi.get<VerifyEmailResponse>("/store/custom/auth/verify-email", { token })
    return response
  },

  /**
   * Complete registration (phase 2 - address)
   */
  completeRegistration: async (
    data: CompleteRegistrationRequest
  ): Promise<CompleteRegistrationResponse> => {
    return customApi.post<CompleteRegistrationResponse>(
      "/store/custom/auth/complete-registration",
      data
    )
  },

  /**
   * Request password reset
   */
  forgotPassword: async (data: ForgotPasswordRequest): Promise<ForgotPasswordResponse> => {
    return customApi.post<ForgotPasswordResponse>("/store/custom/auth/forgot-password", data)
  },

  /**
   * Reset password with token
   */
  resetPassword: async (data: ResetPasswordRequest): Promise<ResetPasswordResponse> => {
    return customApi.post<ResetPasswordResponse>("/store/custom/auth/reset-password", data)
  },
}

