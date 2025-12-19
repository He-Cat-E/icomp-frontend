"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CustomCheckbox } from "@/components/ui/custom-checkbox"
import { useLanguage } from "@/lib/i18n/language-context"
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react"
import Link from "next/link"
import { authService, ApiClientError } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

type AuthMode = "signin" | "signup"

type ValidationErrors = {
  email?: string
  password?: string
  confirmPassword?: string
  firstName?: string
  lastName?: string
  username?: string
}

export function Auth() {
  const { t } = useLanguage()
  const { toast } = useToast()
  const [mode, setMode] = useState<AuthMode>("signin")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    identifier: "", // For login: can be username or email
    username: "", // For signup: optional username
    email: "", // For signup: required email
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    rememberMe: false,
  })

  // Validation functions
  const validateEmail = (email: string): string | undefined => {
    if (!email) {
      return "Email is required"
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address"
    }
    return undefined
  }

  const validatePassword = (password: string): string | undefined => {
    if (!password) {
      return "Password is required"
    }
    if (password.length < 8) {
      return "Password must be at least 8 characters long"
    }
    if (!/(?=.*[a-z])/.test(password)) {
      return "Password must contain at least one lowercase letter"
    }
    if (!/(?=.*[A-Z])/.test(password)) {
      return "Password must contain at least one uppercase letter"
    }
    if (!/(?=.*\d)/.test(password)) {
      return "Password must contain at least one number"
    }
    return undefined
  }

  const validateConfirmPassword = (confirmPassword: string, password: string): string | undefined => {
    if (!confirmPassword) {
      return "Please confirm your password"
    }
    if (confirmPassword !== password) {
      return "Passwords do not match"
    }
    return undefined
  }

  const validateName = (name: string, fieldName: string): string | undefined => {
    if (!name.trim()) {
      return `${fieldName} is required`
    }
    if (name.trim().length < 2) {
      return `${fieldName} must be at least 2 characters`
    }
    return undefined
  }

  const validateUsername = (username: string): string | undefined => {
    if (username && username.length < 3) {
      return "Username must be at least 3 characters long"
    }
    if (username && !/^[a-zA-Z0-9_]+$/.test(username)) {
      return "Username can only contain letters, numbers, and underscores"
    }
    return undefined
  }

  // Validate signup form
  const validateSignupForm = (): boolean => {
    const newErrors: ValidationErrors = {}

    newErrors.email = validateEmail(formData.email)
    newErrors.password = validatePassword(formData.password)
    newErrors.confirmPassword = validateConfirmPassword(formData.confirmPassword, formData.password)
    newErrors.firstName = validateName(formData.firstName, "First name")
    newErrors.lastName = validateName(formData.lastName, "Last name")
    
    if (formData.username) {
      newErrors.username = validateUsername(formData.username)
    }

    setErrors(newErrors)
    return !Object.values(newErrors).some((error) => error !== undefined)
  }

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    if (mode === "signup") {
      validateSignupForm()
    }
  }

  const handleFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    
    // Clear error for this field when user starts typing
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    
    // Real-time validation for password confirmation
    if (name === "password" || name === "confirmPassword") {
      if (touched.confirmPassword) {
        const confirmError = validateConfirmPassword(
          name === "confirmPassword" ? value : formData.confirmPassword,
          name === "password" ? value : formData.password
        )
        setErrors((prev) => ({ ...prev, confirmPassword: confirmError }))
      }
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked } = e.target
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }))
    } else {
      handleFieldChange(e)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (mode === "signup") {
      // Mark all fields as touched for validation
      setTouched({
        email: true,
        password: true,
        confirmPassword: true,
        firstName: true,
        lastName: true,
        username: true,
      })

      // Validate form
      if (!validateSignupForm()) {
        return
      }

      // Phase 1: Send verification email
      setIsLoading(true)
      try {
        await authService.register({
          username: formData.username || undefined,
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
        })
        setEmailSent(true)
        // Reset errors on success
        setErrors({})
      } catch (error) {
        console.error("Registration error:", error)
        const message =
          error instanceof ApiClientError
            ? error.message
            : "Registration failed. Please try again."
        toast({
          title: "Error",
          description: message,
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    } else {
      // Sign in: Use identifier (username or email)
      if (!formData.identifier || !formData.password) {
        toast({
          title: "Error",
          description: "Please enter your username/email and password",
          variant: "destructive",
        })
        return
      }

      setIsLoading(true)
      try {
        const data = await authService.login({
          identifier: formData.identifier,
          password: formData.password,
        })
        localStorage.setItem("auth_token", data.token)
        toast({
          title: "Success",
          description: "Login successful! Redirecting...",
        })
        window.location.href = "/"
      } catch (error) {
        console.error("Login error:", error)
        const message =
          error instanceof ApiClientError
            ? error.message
            : "Login failed. Please try again."
        toast({
          title: "Error",
          description: message,
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }
  }

  const toggleMode = () => {
    setMode(mode === "signin" ? "signup" : "signin")
    setFormData({
      identifier: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      rememberMe: false,
    })
    setErrors({})
    setTouched({})
  }

  return (
    <section className="bg-blue-light min-h-screen py-8 sm:py-12 md:py-16">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-body-small sm:text-body-medium text-navy hover:text-navy-dark mb-6 sm:mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        {/* Auth Container */}
        <div className="max-w-md mx-auto mt-6">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-display-small sm:text-display-medium font-bold text-navy mb-2">
              {mode === "signin" ? t.signIn : emailSent ? t.emailVerificationSent : t.signUp}
            </h1>
            <p className="text-body-medium text-blue-text">
              {mode === "signin"
                ? t.signInToAccount
                : emailSent
                ? t.emailVerificationSentDescription
                : t.createAccount}
            </p>
          </div>

          {/* Email Sent Success Message */}
          {emailSent && mode === "signup" ? (
            <div className="bg-blue-mid rounded-xl mt-16 border border-blue-border/30 p-6 sm:p-8 shadow-lg text-center">
              <div className="mb-4">
                <Mail className="h-12 w-12 text-navy mx-auto mb-4" />
              </div>
              <p className="text-body-medium text-navy mb-4">
                {t.emailVerificationSentDescription}
              </p>
              <Link
                href="/auth"
                className="inline-flex items-center gap-2 text-body-small text-navy hover:text-navy-dark underline transition-colors cursor-pointer"
              >
                {t.backToSignIn}
              </Link>
            </div>
          ) : (
            /* Auth Form */
            <div className="bg-blue-mid rounded-xl border border-blue-border/30 p-6 sm:p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Sign In: Single identifier field (username or email) */}
              {mode === "signin" ? (
                <div>
                  <label htmlFor="identifier" className="block text-body-small font-medium text-navy mb-1.5">
                    {t.usernameOrEmail}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                    <Input
                      id="identifier"
                      name="identifier"
                      type="text"
                      value={formData.identifier}
                      onChange={handleInputChange}
                      className="pl-10 h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                      placeholder={t.usernameOrEmail}
                      required
                    />
                  </div>
                </div>
              ) : (
                <>
                  {/* Sign Up: Username (optional) */}
                  <div>
                    <label htmlFor="username" className="block text-body-small font-medium text-navy mb-1.5">
                      {t.username} <span className="text-blue-text/70 text-xs">(optional)</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                      <Input
                        id="username"
                        name="username"
                        type="text"
                        value={formData.username}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur("username")}
                        className={`pl-10 h-11 bg-blue-light ${
                          errors.username && touched.username
                            ? "border-navy"
                            : "border-blue-border/50"
                        } focus:border-navy text-navy placeholder:text-blue-text/60`}
                        placeholder={t.username}
                      />
                    </div>
                    {errors.username && touched.username && (
                      <p className="mt-1 text-xs text-navy/80">{errors.username}</p>
                    )}
                  </div>

                  {/* Sign Up: First Name and Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-body-small font-medium text-navy mb-1.5">
                        {t.firstName} <span className="text-navy">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                        <Input
                          id="firstName"
                          name="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          onBlur={() => handleBlur("firstName")}
                          className={`pl-10 h-11 bg-blue-light ${
                            errors.firstName && touched.firstName
                              ? "border-navy"
                              : "border-blue-border/50"
                          } focus:border-navy text-navy placeholder:text-blue-text/60`}
                          placeholder={t.firstName}
                        />
                      </div>
                      {errors.firstName && touched.firstName && (
                        <p className="mt-1 text-xs text-navy/80">{errors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-body-small font-medium text-navy mb-1.5">
                        {t.lastName} <span className="text-navy">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                        <Input
                          id="lastName"
                          name="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          onBlur={() => handleBlur("lastName")}
                          className={`pl-10 h-11 bg-blue-light ${
                            errors.lastName && touched.lastName
                              ? "border-navy"
                              : "border-blue-border/50"
                          } focus:border-navy text-navy placeholder:text-blue-text/60`}
                          placeholder={t.lastName}
                        />
                      </div>
                      {errors.lastName && touched.lastName && (
                        <p className="mt-1 text-xs text-navy/80">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* Sign Up: Email */}
                  <div>
                    <label htmlFor="email" className="block text-body-small font-medium text-navy mb-1.5">
                      {t.email} <span className="text-navy">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur("email")}
                        className={`pl-10 h-11 bg-blue-light ${
                          errors.email && touched.email
                            ? "border-navy"
                            : "border-blue-border/50"
                        } focus:border-navy text-navy placeholder:text-blue-text/60`}
                        placeholder={t.email}
                      />
                    </div>
                    {errors.email && touched.email && (
                      <p className="mt-1 text-xs text-navy/80">{errors.email}</p>
                    )}
                  </div>
                </>
              )}

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-body-small font-medium text-navy mb-1.5">
                  {t.password} {mode === "signup" && <span className="text-navy">*</span>}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur("password")}
                    className={`pl-10 pr-10 h-11 bg-blue-light ${
                      errors.password && touched.password
                        ? "border-navy"
                        : "border-blue-border/50"
                    } focus:border-navy text-navy placeholder:text-blue-text/60`}
                    placeholder={t.password}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-text hover:text-navy transition-colors cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && touched.password && (
                  <p className="mt-1 text-xs text-navy/80">{errors.password}</p>
                )}
                {mode === "signup" && formData.password && !errors.password && (
                  <p className="mt-1 text-xs text-blue-text/60">
                    Password must be at least 8 characters with uppercase, lowercase, and number
                  </p>
                )}
              </div>

              {/* Confirm Password (Sign Up only) */}
              {mode === "signup" && (
                <div>
                  <label htmlFor="confirmPassword" className="block text-body-small font-medium text-navy mb-1.5">
                    {t.confirmPassword} <span className="text-navy">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      onBlur={() => handleBlur("confirmPassword")}
                      className={`pl-10 pr-10 h-11 bg-blue-light ${
                        errors.confirmPassword && touched.confirmPassword
                          ? "border-navy"
                          : "border-blue-border/50"
                      } focus:border-navy text-navy placeholder:text-blue-text/60`}
                      placeholder={t.confirmPassword}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-text hover:text-navy transition-colors cursor-pointer"
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && touched.confirmPassword && (
                    <p className="mt-1 text-xs text-navy/80">{errors.confirmPassword}</p>
                  )}
                </div>
              )}

              {/* Remember Me & Forgot Password (Sign In only) */}
              {mode === "signin" && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <CustomCheckbox
                      checked={formData.rememberMe}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, rememberMe: checked === true }))
                      }
                    />
                    <span className="text-body-small mt-1 text-navy">{t.rememberMe}</span>
                  </label>
                  <Link
                    href="/auth/forgot-password"
                    className="text-body-small text-navy hover:text-navy-dark underline transition-colors cursor-pointer"
                  >
                    {t.forgotPassword}
                  </Link>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                disabled={
                  isLoading ||
                  (mode === "signup" &&
                    Object.values(errors).some((error) => error !== undefined))
                }
                className="w-full h-11 bg-navy hover:bg-navy-dark text-blue-light rounded-full text-body-medium font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 text-blue-light animate-spin" />
                    <span className="text-body-medium text-blue-light font-medium cursor-pointer">
                      {mode === "signin" ? "Signing in..." : "Signing up..."}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-body-medium text-blue-light font-medium cursor-pointer">
                      {mode === "signin" ? t.signIn : t.signUp}
                    </span>
                    <ArrowRight className="h-4 w-4 ml-2 text-blue-light" />
                  </>
                )}
              </Button>
            </form>

            {/* Toggle Mode */}
            <div className="mt-6 text-center">
              <p className="text-body-small text-navy">
                {mode === "signin" ? t.noAccount : t.hasAccount}{" "}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-navy hover:text-navy-dark font-medium underline transition-colors cursor-pointer"
                >
                  {mode === "signin" ? t.signUp : t.signIn}
                </button>
              </p>
            </div>
          </div>
          )}
        </div>
      </div>
    </section>
  )
}

