"use client"

import { useLanguage } from "@/lib/i18n/language-context"
import { Building2, Mail, Phone, Printer, MapPin, User, Shield, Info } from "lucide-react"

export default function ImpressumPage() {
  const { t } = useLanguage()

  return (
    <div className="bg-gradient-to-b from-blue-light via-blue-light to-blue-mid/20 py-16 sm:py-20 w-full min-h-screen">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy/10 mb-6">
              <Building2 className="h-8 w-8 text-navy" />
            </div>
            <h1 className="text-display-medium sm:text-display-large font-bold text-navy mb-4 bg-gradient-to-r from-navy to-navy-dark bg-clip-text text-transparent">
              {t.impressumTitle}
            </h1>
            <p className="text-body-large text-blue-text/80">
              {t.impressumSection5TMG}
            </p>
          </div>

          <div className="space-y-6">
            {/* Operator and Contact */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-6 flex items-center gap-3">
                <MapPin className="h-6 w-6 text-navy" />
                {t.impressumOperatorContact}
              </h2>
              <div className="text-body-large space-y-3 text-blue-text">
                <div className="space-y-2">
                  <p className="font-bold text-navy text-headline-small">
                    individual Computers Jens Schönfeld GmbH
                  </p>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-navy/60 mt-0.5 flex-shrink-0" />
                    <div>
                      <p>Im Zemmer 6</p>
                      <p>52152 Simmerath</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-2 border-t border-blue-border/30">
                  <div className="flex items-center gap-2">
                    <Printer className="h-5 w-5 text-navy/60 flex-shrink-0" />
                    <span>Fax: +49 (0)241 12088</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-navy/60 flex-shrink-0" />
                    <span>Tel: +49 (0)241 12077(*)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-navy/60 flex-shrink-0" />
                    <span>
                      E-Mail: <a href="mailto:shop@icomp.de" className="text-navy hover:underline font-medium">shop@icomp.de</a>
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Phone Note */}
            <section className="bg-gradient-to-br from-blue-light/60 to-blue-mid/40 rounded-xl p-6 sm:p-8 border-2 border-navy/20">
              <div className="flex items-start gap-3">
                <Info className="h-6 w-6 text-navy flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-body-medium font-semibold text-navy mb-2">
                    <strong>(*):</strong> {t.impressumPhoneNote}
                  </p>
                </div>
              </div>
            </section>

            {/* Representation */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-6 flex items-center gap-3">
                <User className="h-6 w-6 text-navy" />
                {t.impressumRepresentation}
              </h2>
              <div className="text-body-large space-y-3 text-blue-text">
                <div className="space-y-2">
                  <p>
                    <span className="font-semibold text-navy">{t.impressumManagingPartner}:</span> Jens Schönfeld
                  </p>
                  <p>
                    <span className="font-semibold text-navy">{t.impressumRegisteredOffice}:</span> Simmerath
                  </p>
                </div>
                <div className="pt-2 border-t border-blue-border/30 space-y-2">
                  <p className="text-body-medium text-blue-text/80">
                    {t.impressumCommercialRegister}
                  </p>
                  <p>
                    <span className="font-semibold text-navy">{t.impressumVATID}:</span> DE257081497
                  </p>
                  <p>
                    <span className="font-semibold text-navy">{t.impressumCustomsID}:</span> {t.impressumCustomsIDNote}
                  </p>
                </div>
              </div>
            </section>

            {/* Content Responsible */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                {t.impressumContentResponsible}
              </h2>
              <div className="text-body-large text-blue-text pl-9">
                <p className="font-medium">Jens Schönfeld</p>
              </div>
            </section>

            {/* Liability */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Shield className="h-6 w-6 text-navy" />
                {t.impressumLiability}
              </h2>
              <p className="text-body-large leading-relaxed text-blue-text pl-9">
                {t.impressumLiabilityText}
              </p>
            </section>

            {/* Size Note */}
            <section className="bg-gradient-to-br from-blue-light/60 to-blue-mid/40 rounded-xl p-6 sm:p-8 border border-blue-border/40">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-navy/60 flex-shrink-0 mt-0.5" />
                <p className="text-body-large text-blue-text">
                  {t.impressumSizeNote}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

