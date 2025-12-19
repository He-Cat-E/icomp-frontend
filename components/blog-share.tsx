"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n/language-context"
import { Button } from "@/components/ui/button"
import { Share2, Copy, Check, Facebook, Twitter, Linkedin } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"

type BlogShareProps = {
  title: string
  slug: string
}

export function BlogShare({ title, slug }: BlogShareProps) {
  const { t } = useLanguage()
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  const url = typeof window !== "undefined" ? `${window.location.origin}/blogs/${slug}` : ""

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      toast({
        title: "Erfolg",
        description: "Link kopiert!",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast({
        title: "Fehler",
        description: "Link konnte nicht kopiert werden",
        variant: "destructive",
      })
    }
  }

  const handleShare = (platform: string) => {
    const shareUrls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    }

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], "_blank", "width=600,height=400")
    }
  }

  return (
    <div className="flex items-center gap-4 flex-wrap">
      <span className="text-body-medium text-blue-text/80 font-medium">{t.shareArticle}:</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="text-navy border-navy hover:bg-navy hover:text-blue-light rounded-full px-5"
          >
            <Share2 className="h-4 w-4 mr-2" />
            {t.shareArticle}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-blue-light border-blue-border/50 min-w-[200px]">
          <DropdownMenuItem
            onClick={handleCopy}
            className="cursor-pointer hover:bg-blue-mid/50 focus:bg-blue-mid/50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Kopiert!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Link kopieren
              </>
            )}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => handleShare("facebook")}
            className="cursor-pointer hover:bg-blue-mid/50 focus:bg-blue-mid/50"
          >
            <Facebook className="h-4 w-4 mr-2" />
            Facebook
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => handleShare("twitter")}
            className="cursor-pointer hover:bg-blue-mid/50 focus:bg-blue-mid/50"
          >
            <Twitter className="h-4 w-4 mr-2" />
            Twitter
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => handleShare("linkedin")}
            className="cursor-pointer hover:bg-blue-mid/50 focus:bg-blue-mid/50"
          >
            <Linkedin className="h-4 w-4 mr-2" />
            LinkedIn
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

