"use client"

import { User, Mail } from "lucide-react"

type BlogAuthorCardProps = {
  author: string
}

export function BlogAuthorCard({ author }: BlogAuthorCardProps) {
  return (
    <div className="bg-gradient-to-br from-blue-mid/30 to-blue-light/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-blue-border/30">
      <div className="flex items-start gap-5">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-navy to-navy-dark flex items-center justify-center flex-shrink-0">
          <User className="h-8 w-8 text-blue-light" />
        </div>
        <div className="flex-1">
          <h3 className="text-headline-small font-bold text-navy mb-2">{author}</h3>
          <p className="text-body-medium text-blue-text/80 mb-4 leading-relaxed">
            Experte für Retro-Computing Hardware und Amiga-Systeme. Seit über 30 Jahren in der Retro-Computing-Szene aktiv.
          </p>
          <div className="flex items-center gap-2 text-body-small text-blue-text/70">
            <Mail className="h-4 w-4" />
            <span>support@icomp.de</span>
          </div>
        </div>
      </div>
    </div>
  )
}

