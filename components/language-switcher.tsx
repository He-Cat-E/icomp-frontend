"use client"

import { useLanguage } from "@/lib/i18n/language-context"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage()

  const languages = [
    { code: "de", label: "DE", flag: "🇩🇪" },
    { code: "en", label: "EN", flag: "🇬🇧" },
  ]

  return (
    <div className="inline-flex items-center gap-0.5 bg-navy-dark/50 rounded-md p-0.5 border border-blue-light/10">
      {languages.map((lang) => (
        <Button
          key={lang.code}
          onClick={() => setLocale(lang.code as "de" | "en")}
          variant="ghost"
          size="sm"
          className={cn(
            "gap-1 px-2 py-1 h-7 rounded transition-all duration-200 min-w-[50px]",
            "text-body-small font-medium",
            locale === lang.code
              ? "bg-blue-light text-navy shadow-sm"
              : "text-blue-light/70 hover:text-blue-light hover:bg-blue-light/10 cursor-pointer"
          )}
        >
          <span className="text-xs">{lang.label}</span>
        </Button>
      ))}
    </div>
  )
}
