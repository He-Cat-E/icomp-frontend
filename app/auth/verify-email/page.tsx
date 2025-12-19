"use client"

import { SignupPhase2 } from "@/components/signup-phase2"
import { useSearchParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { authService, ApiClientError } from "@/lib/api"
import { Mail, CheckCircle2, XCircle, Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"

export default function VerifyEmailPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { t } = useLanguage()
  const token = searchParams.get("token")
  const [isVerified, setIsVerified] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showSuccess, setShowSuccess] = useState(true)

  useEffect(() => {
    const verifyEmail = async () => {
      if (token) {
        try {
          const data = await authService.verifyEmail(token)
          setIsVerified(true)
          localStorage.setItem("pending_customer_id", data.customer_id)
          setError(null)
        } catch (error) {
          console.error("Verification error:", error)
          setIsVerified(false)
          setError(
            error instanceof ApiClientError
              ? error.message
              : "Verification failed. Please try again."
          )
        } finally {
          setIsLoading(false)
        }
      } else {
        setIsLoading(false)
        setError("No verification token provided")
      }
    }
    verifyEmail()
  }, [token])

  useEffect(() => {
    if (isVerified && showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isVerified, showSuccess])

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-light">
        <div className="max-w-md w-full mx-auto px-4">
          <div className="bg-[#b5c5d3]/10 backdrop-blur-sm rounded-2xl border border-[#97afbd]/30 p-8 sm:p-12 shadow-2xl text-center">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-[#97afbd]/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-[#b5c5d3] animate-spin" />
              </div>
            </div>
            <h2 className="text-headline-medium font-bold mb-3" style={{ color: "#b5c5d3" }}>
              {t.verifyingEmail || "Verifying Email"}
            </h2>
            <p className="text-body-medium" style={{ color: "#97afbd" }}>
              {t.verifyingEmailDescription || "Please wait while we verify your email address..."}
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (!isVerified || error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-light">
        <div className="max-w-md w-full mx-auto px-4">
          <div className="bg-navy backdrop-blur-sm rounded-2xl border border-[#97afbd]/50 p-8 sm:p-12 shadow-2xl text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#97afbd]/20 mb-6" style={{ border: "2px solid #97afbd" }}>
              <XCircle className="w-10 h-10" style={{ color: "#97afbd" }} />
            </div>
            <h2 className="text-headline-medium font-bold mb-3" style={{ color: "#b5c5d3" }}>
              {t.verificationFailed || "Verification Failed"}
            </h2>
            <p className="text-body-medium mb-6" style={{ color: "#97afbd" }}>
              {error || t.verificationFailedDescription || "Invalid or expired verification link. Please request a new verification email."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/auth"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 transition-all duration-200 font-medium"
                style={{ 
                  borderColor: "#97afbd",
                  color: "#b5c5d3",
                  backgroundColor: "transparent"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#97afbd"
                  e.currentTarget.style.color = "#042330"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent"
                  e.currentTarget.style.color = "#b5c5d3"
                }}
              >
                <ArrowLeft className="w-4 h-4" />
                {t.backToSignIn || "Back to Sign In"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Success state - show success message briefly before redirecting to phase 2
  if (showSuccess && isVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-light">
        <div className="max-w-md w-full mx-auto px-4">
          <div className="bg-navy backdrop-blur-sm rounded-2xl border border-[#97afbd]/30 p-8 sm:p-12 shadow-2xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#97afbd]/20 mb-6" style={{ border: "2px solid #97afbd" }}>
              <CheckCircle2 className="w-10 h-10" style={{ color: "#b5c5d3" }} />
            </div>
            <h2 className="text-headline-medium font-bold mb-3" style={{ color: "#b5c5d3" }}>
              {t.emailVerified || "Email Verified!"}
            </h2>
            <p className="text-body-medium mb-6" style={{ color: "#97afbd" }}>
              {t.emailVerifiedDescription || "Your email has been successfully verified. Redirecting to complete your registration..."}
            </p>
            <div className="flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" style={{ color: "#97afbd" }} />
              <span className="text-body-small" style={{ color: "#97afbd" }}>
                {t.redirecting || "Redirecting..."}
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return <SignupPhase2 />
}

