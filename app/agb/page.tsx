"use client"

import { useLanguage } from "@/lib/i18n/language-context"
import { FileText } from "lucide-react"

export default function AGBPage() {
  const { t } = useLanguage()

  return (
    <div className="bg-gradient-to-b from-blue-light via-blue-light to-blue-mid/20 py-16 sm:py-20 w-full min-h-screen">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy/10 mb-6">
              <FileText className="h-8 w-8 text-navy" />
            </div>
            <h1 className="text-display-medium sm:text-display-large font-bold text-navy mb-4 bg-gradient-to-r from-navy to-navy-dark bg-clip-text text-transparent">
              {t.agbTitle}
            </h1>
            <p className="text-body-large text-blue-text/80">
              {t.agbSubtitle}
              <br />
              <strong className="text-navy">individual Computers Jens Schönfeld GmbH</strong>
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                {t.agbSection1}
              </h2>
              <p className="text-body-large leading-relaxed text-blue-text pl-11">
                {t.agbSection1Text}
              </p>
            </section>

            {/* Section 2 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-6 flex items-center gap-3">
                {t.agbSection2}
              </h2>
              <div className="space-y-6 pl-11">
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection21}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection21Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection22}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection22Text}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-6 flex items-center gap-3">
                {t.agbSection3}
              </h2>
              <div className="space-y-6 pl-11">
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection31}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection31Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection32}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection32Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection33}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text mb-3">
                    {t.agbSection33Text}
                  </p>
                  <ul className="space-y-2 text-body-large ml-4 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-navy mt-1.5">•</span>
                      <span className="text-blue-text">{t.agbSection33List1}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-navy mt-1.5">•</span>
                      <span className="text-blue-text">{t.agbSection33List2}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-navy mt-1.5">•</span>
                      <span className="text-blue-text">{t.agbSection33List3}</span>
                    </li>
                  </ul>
                  <p className="text-body-large leading-relaxed text-blue-text bg-blue-light/50 p-3 rounded-lg border border-blue-border/30">
                    {t.agbSection33Note}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection34}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection34Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection35}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection35Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection36}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection36Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection37}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection37Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection38}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection38Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection39}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection39Text}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                {t.agbSection4}
              </h2>
              <p className="text-body-large leading-relaxed text-blue-text pl-11">
                {t.agbSection4Text}
              </p>
            </section>

            {/* Section 5 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-6 flex items-center gap-3">
                {t.agbSection5}
              </h2>
              <div className="space-y-6 pl-11">
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection51}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection51Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection52}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection52Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection53}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection53Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection54}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection54Text}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-6 flex items-center gap-3">
                {t.agbSection6}
              </h2>
              <div className="space-y-6 pl-11">
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection61}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection61Text}
                  </p>
                </div>
                <div className="border-l-2 border-navy/20 pl-4">
                  <h3 className="text-headline-small font-semibold text-navy mb-3">
                    {t.agbSection62}
                  </h3>
                  <p className="text-body-large leading-relaxed text-blue-text">
                    {t.agbSection62Text}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                {t.agbSection7}
              </h2>
              <p className="text-body-large leading-relaxed text-blue-text pl-11">
                {t.agbSection7Text}
              </p>
            </section>

            {/* Section 8 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                {t.agbSection8}
              </h2>
              <p className="text-body-large leading-relaxed text-blue-text pl-11">
                {t.agbSection8Text}
              </p>
            </section>

            {/* Section 9 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-4 flex items-center gap-3">
                {t.agbSection9}
              </h2>
              <p className="text-body-large leading-relaxed text-blue-text pl-11">
                {t.agbSection9Text}
              </p>
            </section>

            {/* Section 10 */}
            <section className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 border border-blue-border/30 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-6 flex items-center gap-3">
                {t.agbSection10}
              </h2>
              <div className="space-y-4 pl-11">
                <p className="text-body-large leading-relaxed text-blue-text">
                  {t.agbSection10Text}
                </p>
                <p className="text-body-large leading-relaxed text-blue-text bg-blue-light/50 p-3 rounded-lg border border-blue-border/30">
                  {t.agbSection10Note}
                </p>
              </div>
            </section>

            {/* Payment Methods */}
            <section className="bg-gradient-to-br from-navy/10 to-blue-mid/30 rounded-xl p-6 sm:p-8 border-2 border-navy/20 hover:shadow-lg transition-shadow duration-300">
              <h2 className="text-headline-medium font-bold text-navy mb-6">
                {t.agbPaymentMethods}
              </h2>
              <ul className="space-y-3 text-body-large">
                <li className="flex items-center gap-3 text-blue-text">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-navy"></span>
                  {t.agbPaymentSEPA}
                </li>
                <li className="flex items-center gap-3 text-blue-text">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-navy"></span>
                  {t.agbPaymentPayPal}
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

