"use client"

import { useLanguage } from "@/lib/i18n/language-context"
import { Shield, Cookie, Database, User, FileText, AlertCircle, Lock, Eye, Info } from "lucide-react"

export default function PrivacyPage() {
  const { t } = useLanguage()

  return (
    <div className="bg-gradient-to-b from-blue-light via-blue-light to-blue-mid/20 py-16 sm:py-20 w-full min-h-screen">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy/10 mb-6">
              <Shield className="h-8 w-8 text-navy" />
            </div>
            <h1 className="text-display-medium sm:text-display-large font-bold text-navy mb-4 bg-gradient-to-r from-navy to-navy-dark bg-clip-text text-transparent">
              {t.privacyTitle}
            </h1>
            <p className="text-body-large text-blue-text/80">
              {t.privacySubtitle}
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1: General Information */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Info className="h-6 w-6 text-navy" />
                {t.privacySection1Title}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <p>{t.privacySection1Text1}</p>
                <p>{t.privacySection1Text2}</p>
                <div className="pt-4 border-t border-blue-border/30">
                  <p className="font-medium text-navy mb-2">{t.privacySection1Responsible}</p>
                  <p className="whitespace-pre-line">{t.privacySection1Address}</p>
                  <p>{t.privacySection1Tel}</p>
                  <p className="text-body-medium text-blue-text/80 mt-2">{t.privacySection1TelNote}</p>
                  <p>{t.privacySection1Email}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-light/60 to-blue-mid/40 rounded-lg p-4 border border-blue-border/40 mt-4">
                  <p className="font-medium text-navy">{t.privacySection1Objection}</p>
                </div>
              </div>
            </section>

            {/* Section 2: Cookies */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Cookie className="h-6 w-6 text-navy" />
                {t.privacySection2Title}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                {t.privacySection2Subtitle1 && (
                  <div>
                    <h3 className="font-medium text-navy mb-2">{t.privacySection2Subtitle1}</h3>
                    <p>{t.privacySection2Text1}</p>
                  </div>
                )}
                {t.privacySection2Subtitle2 && t.privacySection2Text2 && (
                  <div>
                    <h3 className="font-medium text-navy mb-2">{t.privacySection2Subtitle2}</h3>
                    <p>{t.privacySection2Text2}</p>
                  </div>
                )}
              </div>
            </section>

            {/* Section 3: Non-Personal Data */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Database className="h-6 w-6 text-navy" />
                {t.privacySection3Title}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <p>{t.privacySection3Text1}</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>{t.privacySection3ListItem1}</li>
                  <li>{t.privacySection3ListItem2}</li>
                  <li>{t.privacySection3ListItem3}</li>
                  <li>{t.privacySection3ListItem4}</li>
                  <li>{t.privacySection3ListItem5}</li>
                  <li>{t.privacySection3ListItem6}</li>
                </ul>
                <p>{t.privacySection3Text2}</p>
                <p>{t.privacySection3Text3}</p>
              </div>
            </section>

            {/* Section 4: Personal Data */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <User className="h-6 w-6 text-navy" />
                {t.privacySection4Title}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <p>{t.privacySection4Text1}</p>
                <div className="pt-2">
                  <h3 className="font-medium text-navy mb-2">{t.privacySection4Subtitle1}</h3>
                  <p>{t.privacySection4RegistrationText1}</p>
                  <p>{t.privacySection4RegistrationText2}</p>
                  <p>{t.privacySection4RegistrationText3}</p>
                  <p>{t.privacySection4RegistrationText4}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-light/60 to-blue-mid/40 rounded-lg p-4 border border-blue-border/40 mt-4">
                  <p className="font-medium text-navy">{t.privacySection4Guarantee}</p>
                </div>
              </div>
            </section>

            {/* Section 5: Data Sharing */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <FileText className="h-6 w-6 text-navy" />
                {t.privacySection5Title}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <p>{t.privacySection5Text1}</p>
                <div className="pt-2">
                  <p>{t.privacySection5Text2}</p>
                </div>
                <div className="pt-2">
                  <h3 className="font-medium text-navy mb-2">{t.privacySection5PayPal}</h3>
                  <p>{t.privacySection5PayPalText}</p>
                </div>
                <div className="pt-2">
                  <h3 className="font-medium text-navy mb-2">{t.privacySection5SEPA}</h3>
                  <p>{t.privacySection5SEPAText}</p>
                </div>
                <div className="pt-2">
                  <h3 className="font-medium text-navy mb-2">{t.privacySection5Shipping}</h3>
                  <p>{t.privacySection5ShippingText}</p>
                </div>
              </div>
            </section>

            {/* Section 6: Trackers & Analytics */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Eye className="h-6 w-6 text-navy" />
                {t.privacySection6Title}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <p>{t.privacySection6Text1}</p>
                {t.privacySection6Text2 && <p>{t.privacySection6Text2}</p>}
                {t.privacySection6Text3 && (
                  <div className="bg-gradient-to-br from-blue-light/60 to-blue-mid/40 rounded-lg p-4 border border-blue-border/40 mt-4">
                    <p>{t.privacySection6Text3}</p>
                  </div>
                )}
              </div>
            </section>

            {/* Section 7: Your Rights */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Lock className="h-6 w-6 text-navy" />
                {t.privacySection7Title}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <div>
                  <h3 className="font-medium text-navy mb-2">{t.privacySection7Subtitle1}</h3>
                  <p>{t.privacySection7Text1}</p>
                </div>
                <div>
                  <h3 className="font-medium text-navy mb-2">{t.privacySection7Subtitle2}</h3>
                  <p>{t.privacySection7Text2}</p>
                </div>
                <div>
                  <h3 className="font-medium text-navy mb-2">{t.privacySection7Subtitle3}</h3>
                  <p>{t.privacySection7Text3}</p>
                </div>
                <div>
                  <h3 className="font-medium text-navy mb-2">{t.privacySection7Subtitle4}</h3>
                  <p>{t.privacySection7Text4}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

