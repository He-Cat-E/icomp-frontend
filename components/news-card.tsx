"use client"

import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"
import type { NewsItem } from "@/lib/news"
import { formatNewsDate } from "@/lib/news"
import { useState } from "react"
import { Calendar, Tag, ArrowRight } from "lucide-react"

type NewsCardProps = {
  newsItem: NewsItem
  featured?: boolean
}


export function NewsCard({ newsItem, featured = false }: NewsCardProps) {
  const { t } = useLanguage()
  const [isHovered, setIsHovered] = useState(false)
  
  const title = newsItem.title
  const excerpt = newsItem.excerpt
  const slug = newsItem.slug
  const imageAlt = newsItem.imageAlt || title

  return (
    <Link
      href={`/news/${slug}`}
      className={`group relative bg-blue-light rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-navy hover:border-navy/50 cursor-pointer w-full min-w-0 block ${
        featured ? "lg:col-span-2" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      {newsItem.image && (
        <div className="relative h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-blue-light/30 to-blue-muted/20 overflow-hidden">
          <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-105">
            <Image
              src={newsItem.image}
              alt={imageAlt}
              fill
              className="object-cover transition-opacity duration-300"
              sizes={featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            />
          </div>
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/5 transition-colors duration-300 pointer-events-none" />
        </div>
      )}

      {/* Content */}
      <div className="p-5 sm:p-6 space-y-3">
        {/* Date */}
        <div className="flex items-center justify-end gap-1.5 text-body-small text-blue-text">
          <Calendar className="h-3.5 w-3.5" />
          <time dateTime={newsItem.publishedAt}>
            {formatNewsDate(newsItem.publishedAt)}
          </time>
        </div>

        {/* Title */}
        <h3 className={`text-headline-small sm:text-headline-medium font-bold text-navy group-hover:text-navy-dark transition-colors line-clamp-2 ${
          featured ? "text-headline-medium sm:text-headline-large" : ""
        }`}>
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-body-medium text-blue-text line-clamp-3">
          {excerpt}
        </p>

        {/* Tags */}
        {newsItem.tags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="h-3.5 w-3.5 text-blue-text opacity-60" />
            <div className="flex items-center gap-1.5 flex-wrap">
              {newsItem.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-body-small text-blue-text opacity-70 px-2 py-0.5 bg-blue-muted/50 rounded-full"
                >
                  {tag}
                </span>
              ))}
              {newsItem.tags.length > 3 && (
                <span className="text-body-small text-blue-text opacity-50">
                  +{newsItem.tags.length - 3}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Read More */}
        <div className="flex items-center gap-2 text-body-medium text-navy font-medium pt-2 group-hover:gap-3 transition-all">
          <span>{t.readMore}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>

      {/* Featured Badge */}
      {newsItem.featured && (
        <div className="absolute top-4 left-4 z-10">
          <Badge className="bg-navy text-blue-light rounded-full px-3 py-1 text-xs font-bold shadow-lg border-2 border-blue-light">
            {t.featured}
          </Badge>
        </div>
      )}
    </Link>
  )
}

