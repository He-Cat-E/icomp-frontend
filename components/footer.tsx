"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n/language-context";

export function Footer() {
  const { t } = useLanguage();

  return (
    <>
      {/* Info Sections */}
      <section className="bg-navy w-full py-16">
        <div className="grid md:grid-cols-2 max-w-container mx-auto">
          {/* Technical Documentation */}
          <div className="text-blue-light p-8">
            <h3 className="text-headline-small font-bold mb-4">
              {t.technicalDocs}
            </h3>
            <p className="text-blue-light mb-6 leading-relaxed text-body-large">
              {t.technicalDocsText}
            </p>
            <Button
              variant="outline"
              className="border-blue-light px-16 py-5 text-blue-light hover:bg-blue-light hover:text-navy rounded-full bg-transparent cursor-pointer"
            >
              {t.toWiki}
            </Button>
          </div>

          {/* Ask the Developers */}
          <div className="bg-blue-light text-navy relative overflow-hidden pb-16">
            <div className="p-8">
              <h3 className="text-headline-small font-bold mb-4">
                {t.askDevs}
              </h3>
              <p className="text-navy-dark mb-6 leading-relaxed text-body-large">
                {t.askDevsText}
              </p>
              <Button className="bg-navy px-16 py-6 hover:bg-navy-dark text-blue-light rounded-full cursor-pointer">
                {t.toSupportForum}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-blue-light py-12">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <h4 className="font-bold mb-4 text-title-md">{t.headquarters}</h4>
              <p className="text-blue-light text-body-medium leading-relaxed">
                Individual Computers
                <br />
                Jens Schönfeld GmbH
                <br />
                Im Zemmer 6<br />
                52152 Simmerath
                <br />
                Germany
              </p>
            </div>

            {/* Shop Links */}
            <div>
              <h4 className="font-bold mb-4 text-title-md">{t.shop}</h4>
              <ul className="space-y-2 text-body-medium text-blue-light">
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.allProducts}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.amiga}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.commodore}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.pcIndustrial}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.spareParts}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.yourComputer}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="font-bold mb-4 text-title-md">
                {t.customerService}
              </h4>
              <ul className="space-y-2 text-body-medium text-blue-light">
                <li>
                  <Link href="/news" className="hover:text-blue-light transition">
                    {t.news}
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="hover:text-blue-light transition">
                    {t.blogsTitle}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.supportForum}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.info}
                  </Link>
                </li>
                <li>
                  <Link href="/influencer-policy" className="hover:text-blue-light transition">
                    {t.influencerPolicy}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold mb-4 text-title-md">{t.legalNotice}</h4>
              <ul className="space-y-2 text-body-medium text-blue-light">
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.shippingReturns}
                  </Link>
                </li>
                <li>
                  <Link href="/agb" className="hover:text-blue-light transition">
                    {t.terms}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-blue-light transition">
                    {t.paymentMethods}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-blue-light transition">
                    {t.privacy}
                  </Link>
                </li>
                <li>
                  <Link href="/impressum" className="hover:text-blue-light transition">
                    {t.imprint}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-navy-dark text-center text-body-medium text-blue-light">
            <p>{t.copyright}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
