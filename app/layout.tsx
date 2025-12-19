import type React from "react"
import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/lib/i18n/language-context"
import { CategoryProvider } from "@/lib/category-context"
import { CartProvider } from "@/lib/cart-context"
import { NavigationProvider } from "@/lib/navigation-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { RouteLoading } from "@/components/route-loading"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const _geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Icomp",
  description: "Retro-Computing Hardware seit 1994. Amiga, Commodore, PC/Industrial Produkte und Ersatzteile.",
  generator: "Icomp",
  keywords: ["Amiga", "Commodore", "Retro Computing", "Computer Hardware", "Individual Computers"],
  authors: [{ name: "Individual Computers Jens Schönfeld GmbH" }],
  icons: {
    icon: [
      {
        url: "/icon.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.png",
        type: "image/png",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de">
      <body className="font-sans antialiased">
        <LanguageProvider>
          <CategoryProvider>
            <CartProvider>
              <NavigationProvider>
                <RouteLoading />
                <div className="min-h-screen bg-blue-light">
                  <Header />
            {children}
                  <Footer />
                  <ScrollToTop />
                </div>
              </NavigationProvider>
            </CartProvider>
          </CategoryProvider>
        </LanguageProvider>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
