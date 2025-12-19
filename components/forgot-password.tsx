"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/lib/i18n/language-context"
import { ArrowLeft, Mail, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { authService, ApiClientError } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export function ForgotPassword() {
  const { t } = useLanguage()
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isSubmitted) {
      // Trigger animation after a brief delay
      const timer = setTimeout(() => {
        setIsAnimating(true)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [isSubmitted])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await authService.forgotPassword({ email })
      setIsSubmitted(true)
    } catch (error) {
      console.error("Forgot password error:", error)
      const message =
        error instanceof ApiClientError
          ? error.message
          : "Failed to send reset link. Please try again."
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      })
    }
  }

  if (isSubmitted) {
    return (
      <section className="bg-blue-light min-h-screen py-8 sm:py-12 md:py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            href="/auth"
            className="inline-flex items-center gap-2 text-body-small sm:text-body-medium text-navy hover:text-navy-dark mb-6 sm:mb-8 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.backToSignIn}</span>
          </Link>

          {/* Success Message */}
          <div className="max-w-md mx-auto mt-28">
            <div
              className={`bg-blue-mid rounded-xl border border-blue-border/30 p-6 sm:p-8 shadow-lg text-center transition-all duration-500 ease-out ${
                isAnimating
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-4 scale-95"
              }`}
            >
              <div className="flex justify-center mb-4">
                <div
                  className={`h-16 w-16 rounded-full bg-navy flex items-center justify-center transition-all duration-500 delay-200 ease-out ${
                    isAnimating
                      ? "opacity-100 scale-100 rotate-0"
                      : "opacity-0 scale-0 rotate-180"
                  }`}
                >
                  <CheckCircle
                    className={`h-8 w-8 text-blue-light transition-all duration-300 delay-300 ${
                      isAnimating ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    }`}
                  />
                </div>
              </div>
              <h1
                className={`text-display-small sm:text-display-medium font-bold text-navy mb-2 transition-all duration-500 delay-300 ease-out ${
                  isAnimating
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                }`}
              >
                {t.resetLinkSent}
              </h1>
              <p
                className={`text-body-medium text-blue-text mb-6 transition-all duration-500 delay-400 ease-out ${
                  isAnimating
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                }`}
              >
                {t.resetLinkSentDescription}
              </p>
              <div
                className={`transition-all duration-500 delay-500 ease-out ${
                  isAnimating
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                }`}
              >
                <Link href="/auth">
                  <Button
                    size="lg"
                    className="w-full h-11 bg-navy hover:bg-navy-dark text-blue-light rounded-full text-body-medium font-medium cursor-pointer transition-transform hover:scale-105"
                  >
                    <span className="text-body-medium text-blue-light font-medium cursor-pointer">
                      {t.backToSignIn}
                    </span>
                    <ArrowRight className="h-4 w-4 ml-2 text-blue-light" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-blue-light min-h-screen py-8 sm:py-12 md:py-16">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/auth"
          className="inline-flex items-center gap-2 text-body-small sm:text-body-medium text-navy hover:text-navy-dark mb-6 sm:mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.backToSignIn}</span>
        </Link>

        {/* Reset Password Container */}
        <div className="max-w-md mx-auto mt-28">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-display-small sm:text-display-medium font-bold text-navy mb-2">
              {t.resetPasswordTitle}
            </h1>
            <p className="text-body-medium text-blue-text">
              {t.resetPasswordDescription}
            </p>
          </div>

          {/* Reset Password Form */}
          <div className="bg-blue-mid rounded-xl border border-blue-border/30 p-6 sm:p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-body-small font-medium text-navy mb-1.5">
                  {t.email}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                    placeholder={t.email}
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full h-11 bg-navy hover:bg-navy-dark text-blue-light rounded-full text-body-medium font-medium cursor-pointer"
              >
                <span className="text-body-medium text-blue-light font-medium cursor-pointer">{t.resetPassword}</span>
                <ArrowRight className="h-4 w-4 ml-2 text-blue-light" />
              </Button>
            </form>

            {/* Back to Sign In */}
            <div className="mt-6 text-center">
              <Link
                href="/auth"
                className="text-body-small text-navy hover:text-navy-dark underline transition-colors cursor-pointer"
              >
                {t.backToSignIn}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
