"use client"

import { useLanguage } from "@/lib/i18n/language-context"
import { Megaphone, Users, Shield, Eye, Heart, Link as LinkIcon } from "lucide-react"

export default function InfluencerPolicyPage() {
  const { t } = useLanguage()

  return (
    <div className="bg-gradient-to-b from-blue-light via-blue-light to-blue-mid/20 py-16 sm:py-20 w-full min-h-screen">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy/10 mb-6">
              <Megaphone className="h-8 w-8 text-navy" />
            </div>
            <h1 className="text-display-medium sm:text-display-large font-bold text-navy mb-4 bg-gradient-to-r from-navy to-navy-dark bg-clip-text text-transparent">
              {t.influencerPolicyTitle}
            </h1>
            <p className="text-body-large text-blue-text/80">
              {t.influencerPolicySubtitle}
            </p>
          </div>

          <div className="space-y-6">
            {/* Introduction */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Users className="h-6 w-6 text-navy" />
                {t.influencerPolicyIntro}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <p>{t.influencerPolicyIntroText1}</p>
                <p>{t.influencerPolicyIntroText2}</p>
              </div>
            </section>

            {/* Policy Explanation */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Shield className="h-6 w-6 text-navy" />
                {t.influencerPolicyWhy}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <p>{t.influencerPolicyWhyText1}</p>
                <p>{t.influencerPolicyWhyText2}</p>
              </div>
            </section>

            {/* How to Order */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Eye className="h-6 w-6 text-navy" />
                {t.influencerPolicyHowTo}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <p>{t.influencerPolicyHowToText1}</p>
                {t.influencerPolicyHowToText2 && <p>{t.influencerPolicyHowToText2}</p>}
              </div>
            </section>

            {/* Return Policy */}
            <section className="bg-gradient-to-br from-blue-light/60 to-blue-mid/40 rounded-xl p-6 sm:p-8 border border-blue-border/40">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                <Heart className="h-6 w-6 text-navy" />
                {t.influencerPolicyReturns}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                {t.influencerPolicyReturnsText1 && <p>{t.influencerPolicyReturnsText1}</p>}
                {t.influencerPolicyReturnsText2 && <p>{t.influencerPolicyReturnsText2}</p>}
              </div>
            </section>

            {/* Success and Values */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4">
                {t.influencerPolicySuccess}
              </h2>
              <div className="text-body-large leading-relaxed text-blue-text space-y-4">
                <p>{t.influencerPolicySuccessText1}</p>
                <p>{t.influencerPolicySuccessText2}</p>
                <p className="font-medium text-navy">{t.influencerPolicySuccessText3}</p>
              </div>
            </section>

            {/* Link Section */}
            <section className="bg-gradient-to-br from-blue-light/60 to-blue-mid/40 rounded-xl p-6 sm:p-8 border border-blue-border/40 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <LinkIcon className="h-6 w-6 text-navy" />
                <p className="text-body-large text-blue-text font-medium">
                  {t.influencerPolicyLinkText}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

