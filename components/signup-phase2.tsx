"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CustomCheckbox } from "@/components/ui/custom-checkbox"
import { useLanguage } from "@/lib/i18n/language-context"
import { ArrowLeft, Mail, Phone, MapPin, Building, ArrowRight, ChevronDown, ChevronUp } from "lucide-react"
import Link from "next/link"
import { authService, ApiClientError } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

// Countries that use "number first, then street"
const NUMBER_FIRST_COUNTRIES = ["GB", "CA", "US", "AU", "FR"]

type AddressData = {
  company?: string
  country: string
  street: string
  houseNumber: string
  flatNumber?: string
  postalCode: string
  city: string
  state: string
}

type Phase2FormData = {
  billing: AddressData
  shipping: AddressData
  shippingSameAsBilling: boolean
  mobilePhone: string
  showLandline: boolean
  landline?: string
}

export function SignupPhase2() {
  const { t } = useLanguage()
  const { toast } = useToast()
  const [formData, setFormData] = useState<Phase2FormData>({
    billing: {
      company: "",
      country: "",
      street: "",
      houseNumber: "",
      flatNumber: "",
      postalCode: "",
      city: "",
      state: "",
    },
    shipping: {
      company: "",
      country: "",
      street: "",
      houseNumber: "",
      flatNumber: "",
      postalCode: "",
      city: "",
      state: "",
    },
    shippingSameAsBilling: false,
    mobilePhone: "",
    showLandline: false,
    landline: "",
  })

  const isNumberFirstCountry = (country: string) => {
    return NUMBER_FIRST_COUNTRIES.includes(country)
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    addressType: "billing" | "shipping"
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [addressType]: {
        ...prev[addressType],
        [name]: value,
      },
    }))
  }

  const handleShippingSameToggle = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      shippingSameAsBilling: checked,
      shipping: checked ? { ...prev.billing } : prev.shipping,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const customerId = localStorage.getItem("pending_customer_id")
    if (!customerId) {
      toast({
        title: "Error",
        description: "Session expired. Please register again.",
        variant: "destructive",
      })
      setTimeout(() => {
        window.location.href = "/auth"
      }, 2000)
      return
    }

    try {
      await authService.completeRegistration({
        customer_id: customerId,
        billing: formData.billing,
        shipping: formData.shipping,
        shippingSameAsBilling: formData.shippingSameAsBilling,
        mobilePhone: formData.mobilePhone,
        landline: formData.landline || undefined,
      })
      localStorage.removeItem("pending_customer_id")
      toast({
        title: "Success",
        description: "Registration completed successfully! Redirecting...",
      })
      setTimeout(() => {
        window.location.href = "/auth"
      }, 1500)
    } catch (error) {
      console.error("Complete registration error:", error)
      const message =
        error instanceof ApiClientError
          ? error.message
          : "Registration completion failed. Please try again."
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      })
    }
  }

  const renderAddressFields = (addressType: "billing" | "shipping", address: AddressData) => {
    const isNumberFirst = isNumberFirstCountry(address.country)
    const isShipping = addressType === "shipping"

    return (
      <div className="space-y-4">
        {/* Company (Optional) */}
        <div>
          <label
            htmlFor={`${addressType}-company`}
            className="block text-body-small font-medium text-navy mb-1.5"
          >
            {t.company} <span className="text-blue-text/70 text-xs">(optional)</span>
          </label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
            <Input
              id={`${addressType}-company`}
              name="company"
              type="text"
              value={address.company || ""}
              onChange={(e) => handleInputChange(e, addressType)}
              className="pl-10 h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
              placeholder={t.company}
            />
          </div>
        </div>

        {/* Country */}
        <div>
          <label
            htmlFor={`${addressType}-country`}
            className="block text-body-small font-medium text-navy mb-1.5"
          >
            {t.country} <span className="text-navy">*</span>
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
            <select
              id={`${addressType}-country`}
              name="country"
              value={address.country}
              onChange={(e) => handleInputChange(e, addressType)}
              className="w-full pl-10 h-11 bg-blue-light border border-blue-border/50 focus:border-navy text-navy rounded-md cursor-pointer"
              required
            >
              <option value="">{t.country}</option>
              <option value="DE">Germany</option>
              <option value="AT">Austria</option>
              <option value="CH">Switzerland</option>
              <option value="GB">United Kingdom</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="AU">Australia</option>
              <option value="FR">France</option>
              {/* Add more countries as needed */}
            </select>
          </div>
        </div>

        {/* Street and House Number - Order based on country */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {isNumberFirst ? (
            <>
              <div>
                <label
                  htmlFor={`${addressType}-houseNumber`}
                  className="block text-body-small font-medium text-navy mb-1.5"
                >
                  {t.houseNumber} <span className="text-navy">*</span>
                </label>
                <Input
                  id={`${addressType}-houseNumber`}
                  name="houseNumber"
                  type="text"
                  value={address.houseNumber}
                  onChange={(e) => handleInputChange(e, addressType)}
                  className="h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                  placeholder={t.houseNumber}
                  required
                />
              </div>
              <div>
                <label
                  htmlFor={`${addressType}-street`}
                  className="block text-body-small font-medium text-navy mb-1.5"
                >
                  {t.street} <span className="text-navy">*</span>
                </label>
                <Input
                  id={`${addressType}-street`}
                  name="street"
                  type="text"
                  value={address.street}
                  onChange={(e) => handleInputChange(e, addressType)}
                  className="h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                  placeholder={t.street}
                  required
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label
                  htmlFor={`${addressType}-street`}
                  className="block text-body-small font-medium text-navy mb-1.5"
                >
                  {t.street} <span className="text-navy">*</span>
                </label>
                <Input
                  id={`${addressType}-street`}
                  name="street"
                  type="text"
                  value={address.street}
                  onChange={(e) => handleInputChange(e, addressType)}
                  className="h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                  placeholder={t.street}
                  required
                />
              </div>
              <div>
                <label
                  htmlFor={`${addressType}-houseNumber`}
                  className="block text-body-small font-medium text-navy mb-1.5"
                >
                  {t.houseNumber} <span className="text-navy">*</span>
                </label>
                <Input
                  id={`${addressType}-houseNumber`}
                  name="houseNumber"
                  type="text"
                  value={address.houseNumber}
                  onChange={(e) => handleInputChange(e, addressType)}
                  className="h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                  placeholder={t.houseNumber}
                  required
                />
              </div>
            </>
          )}
        </div>

        {/* Flat Number (Optional) */}
        <div>
          <label
            htmlFor={`${addressType}-flatNumber`}
            className="block text-body-small font-medium text-navy mb-1.5"
          >
            {t.flatNumber} <span className="text-blue-text/70 text-xs">(optional)</span>
          </label>
          <Input
            id={`${addressType}-flatNumber`}
            name="flatNumber"
            type="text"
            value={address.flatNumber || ""}
            onChange={(e) => handleInputChange(e, addressType)}
            className="h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
            placeholder={t.flatNumber}
          />
        </div>

        {/* Postal Code and City */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${addressType}-postalCode`}
              className="block text-body-small font-medium text-navy mb-1.5"
            >
              {t.postalCode} <span className="text-navy">*</span>
            </label>
            <Input
              id={`${addressType}-postalCode`}
              name="postalCode"
              type="text"
              value={address.postalCode}
              onChange={(e) => handleInputChange(e, addressType)}
              className="h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
              placeholder={t.postalCode}
              required
            />
          </div>
          <div>
            <label
              htmlFor={`${addressType}-city`}
              className="block text-body-small font-medium text-navy mb-1.5"
            >
              {t.city} <span className="text-navy">*</span>
            </label>
            <Input
              id={`${addressType}-city`}
              name="city"
              type="text"
              value={address.city}
              onChange={(e) => handleInputChange(e, addressType)}
              className="h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
              placeholder={t.city}
              required
            />
          </div>
        </div>

        {/* State */}
        <div>
          <label
            htmlFor={`${addressType}-state`}
            className="block text-body-small font-medium text-navy mb-1.5"
          >
            {t.state} <span className="text-navy">*</span>
          </label>
          <Input
            id={`${addressType}-state`}
            name="state"
            type="text"
            value={address.state}
            onChange={(e) => handleInputChange(e, addressType)}
            className="h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
            placeholder={t.state}
            required
          />
        </div>
      </div>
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

        {/* Phase 2 Container */}
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-display-small sm:text-display-medium font-bold text-navy mb-2">
              {t.phase2Title}
            </h1>
            <p className="text-body-medium text-blue-text">
              {t.phase2Description}
            </p>
          </div>

          {/* Phase 2 Form */}
          <div className="bg-blue-mid rounded-xl border border-blue-border/30 p-6 sm:p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Billing Address */}
              <div>
                <h2 className="text-title-medium font-semibold text-navy mb-4">
                  {t.billingAddress}
                </h2>
                {renderAddressFields("billing", formData.billing)}
              </div>

              {/* Shipping Same as Billing */}
              <div className="pt-4 border-t border-blue-border/30">
                <label className="flex items-center gap-2 cursor-pointer">
                  <CustomCheckbox
                    checked={formData.shippingSameAsBilling}
                    onCheckedChange={handleShippingSameToggle}
                  />
                  <span className="text-body-medium text-navy mt-1">{t.shippingSameAsBilling}</span>
                </label>
              </div>

              {/* Shipping Address */}
              {!formData.shippingSameAsBilling && (
                <div>
                  <h2 className="text-title-medium font-semibold text-navy mb-4">
                    {t.shippingAddress}
                  </h2>
                  {renderAddressFields("shipping", formData.shipping)}
                </div>
              )}

              {/* Phone Numbers */}
              <div className="pt-4 border-t border-blue-border/30 space-y-4">
                <h2 className="text-title-medium font-semibold text-navy mb-4">
                  {t.mobilePhone}
                </h2>
                
                {/* Mobile Phone (Mandatory) */}
                <div>
                  <label
                    htmlFor="mobilePhone"
                    className="block text-body-small font-medium text-navy mb-1.5"
                  >
                    {t.mobilePhone} <span className="text-navy">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                    <Input
                      id="mobilePhone"
                      name="mobilePhone"
                      type="tel"
                      value={formData.mobilePhone}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, mobilePhone: e.target.value }))
                      }
                      className="pl-10 h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                      placeholder={t.mobilePhone}
                      required
                    />
                  </div>
                </div>

                {/* Landline (Optional, Collapsed by default) */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, showLandline: !prev.showLandline }))
                    }
                    className="flex items-center gap-2 text-body-small font-medium text-navy hover:text-navy-dark transition-colors cursor-pointer"
                  >
                    {formData.showLandline ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                    <span>{t.landline} <span className="text-blue-text/70 text-xs">(optional)</span></span>
                  </button>

                  {formData.showLandline && (
                    <div className="mt-2">
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                        <Input
                          id="landline"
                          name="landline"
                          type="tel"
                          value={formData.landline || ""}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, landline: e.target.value }))
                          }
                          className="pl-10 h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                          placeholder={t.landline}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full h-11 bg-navy hover:bg-navy-dark text-blue-light rounded-full text-body-medium font-medium cursor-pointer"
              >
                <span className="text-body-medium text-blue-light font-medium cursor-pointer">
                  {t.completeRegistration}
                </span>
                <ArrowRight className="h-4 w-4 ml-2 text-blue-light" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

