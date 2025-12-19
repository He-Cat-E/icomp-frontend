"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"
import type { NewsItem } from "@/lib/news"
import { formatNewsDate } from "@/lib/news"
import { Calendar, ArrowRight } from "lucide-react"

type NewsItemProps = {
  newsItem: NewsItem
  layout: "left" | "right" // left = image left, text right | right = image right, text left
}

export function NewsItemComponent({ newsItem, layout }: NewsItemProps) {
  const { t } = useLanguage()

  const isImageLeft = layout === "left"
  const imageSection = (
    <div className="relative h-full min-h-[300px] lg:min-h-[400px] bg-gradient-to-br from-blue-light/30 to-blue-muted/20 overflow-hidden rounded-xl lg:rounded-2xl">
      {newsItem.image ? (
        <Image
          src={newsItem.image}
          alt={newsItem.imageAlt || newsItem.title}
          fill
          className="object-cover transition-transform duration-700 hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      ) : (
        <div className="w-full h-full bg-blue-mid/50 flex items-center justify-center">
          <span className="text-blue-text/50 text-body-large">Kein Bild</span>
        </div>
      )}
      {/* Featured Badge */}
      {newsItem.featured && (
        <div className="absolute top-4 left-4 z-10">
          <div className="bg-navy text-blue-light rounded-full px-4 py-1.5 text-xs font-bold shadow-lg">
            {t.featured}
          </div>
        </div>
      )}
    </div>
  )

  const textSection = (
    <div className="flex flex-col justify-center h-full space-y-4 lg:space-y-6">
      {/* Date */}
      <div className="flex items-center gap-2 text-body-small text-blue-text">
        <Calendar className="h-4 w-4" />
        <time dateTime={newsItem.publishedAt}>
          {formatNewsDate(newsItem.publishedAt)}
        </time>
      </div>

      {/* Title */}
      <h2 className="text-headline-medium lg:text-headline-large font-bold text-navy leading-tight hover:text-navy-dark transition-colors">
        <Link href={`/news/${newsItem.slug}`}>
          {newsItem.title}
        </Link>
      </h2>

      {/* Excerpt */}
      <p className="text-body-large text-blue-text leading-relaxed line-clamp-3">
        {newsItem.excerpt}
      </p>

      {/* Tags */}
      {newsItem.tags.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          {newsItem.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-body-small text-blue-text/70 px-3 py-1 bg-blue-muted/30 rounded-full border border-blue-border/30"
            >
              {tag}
            </span>
          ))}
          {newsItem.tags.length > 3 && (
            <span className="text-body-small text-blue-text/50">
              +{newsItem.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Read More Link */}
      <Link
        href={`/news/${newsItem.slug}`}
        className="inline-flex items-center gap-2 text-body-medium text-navy font-semibold hover:text-navy-dark transition-colors group mt-2"
      >
        <span>{t.readMore}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  )

  return (
    <article className="group relative bg-blue-light rounded-xl lg:rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-navy/50 hover:border-navy/30 w-full">
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-8 p-6 lg:p-8 w-full ${
        isImageLeft ? "" : "lg:flex-row-reverse"
      }`}>
        {/* Image Section */}
        <div className={`${isImageLeft ? "lg:order-1" : "lg:order-2"} mb-6 lg:mb-0`}>
          <Link href={`/news/${newsItem.slug}`}>
            {imageSection}
          </Link>
        </div>

        {/* Text Section */}
        <div className={`${isImageLeft ? "lg:order-2" : "lg:order-1"}`}>
          {textSection}
        </div>
      </div>
    </article>
  )
}

