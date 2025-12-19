"use client"

import { useParams, notFound } from "next/navigation"
import { getNewsBySlug, getRelatedNews, getPreviousNews, getNextNews, formatNewsDate, type NewsItem } from "@/lib/news"
import { useLanguage } from "@/lib/i18n/language-context"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Calendar, Tag, User } from "lucide-react"
import { NewsItemComponent } from "@/components/news-item"

export default function NewsDetailPage() {
  const params = useParams()
  const { t } = useLanguage()
  const slug = params.slug as string

  const newsItem = getNewsBySlug(slug)

  if (!newsItem) {
    notFound()
  }

  const relatedNews = getRelatedNews(newsItem, 3)
  const previousNews = getPreviousNews(newsItem)
  const nextNews = getNextNews(newsItem)

  // Parse markdown-like content (simple line breaks and bold)
  const formattedContent = newsItem.content
    .split("\n\n")
    .map((paragraph, index) => {
      // Check if paragraph is a heading (starts with **)
      if (paragraph.trim().startsWith("**") && paragraph.trim().endsWith("**")) {
        const text = paragraph.trim().slice(2, -2)
        return (
          <h3 key={index} className="text-headline-small font-bold text-navy mt-6 mb-3">
            {text}
          </h3>
        )
      }
      // Regular paragraph
      const lines = paragraph.split("\n").map((line, lineIndex) => {
        // Simple bold formatting
        const parts = line.split(/(\*\*.*?\*\*)/g).map((part, partIndex) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={partIndex}>{part.slice(2, -2)}</strong>
          }
          return <span key={partIndex}>{part}</span>
        })
        return (
          <p key={lineIndex} className="text-body-large text-blue-text mb-4 leading-relaxed">
            {parts}
          </p>
        )
      })
      return <div key={index}>{lines}</div>
    })

  return (
    <article className="bg-blue-light py-16 w-full min-h-screen">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-container">
        {/* Back Button */}
        <Link href="/news">
          <Button
            variant="ghost"
            className="mb-8 text-navy hover:text-navy-dark hover:bg-blue-mid/50 rounded-full px-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backToNews}
          </Button>
        </Link>

        {/* Header */}
        <header className="mb-8">
          {/* Date */}
          <div className="flex items-center gap-2 text-body-medium text-blue-text mb-4">
            <Calendar className="h-4 w-4" />
            <time dateTime={newsItem.publishedAt}>
              {formatNewsDate(newsItem.publishedAt)}
            </time>
          </div>

          {/* Title */}
          <h1 className="text-display-small sm:text-display-medium font-bold text-navy mb-4">
            {newsItem.title}
          </h1>

          {/* Meta Information */}
          <div className="flex items-center gap-4 flex-wrap text-body-medium text-blue-text">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{newsItem.author}</span>
            </div>
            {newsItem.tags.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="h-4 w-4" />
                {newsItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-muted/50 rounded-full text-body-small border border-blue-border/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Featured Image */}
        {newsItem.image && (
          <div className="relative w-full h-64 sm:h-80 lg:h-96 mb-8 rounded-xl overflow-hidden">
            <Image
              src={newsItem.image}
              alt={newsItem.imageAlt || newsItem.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-blue-mid/30 rounded-xl p-6 sm:p-8 mb-8">
            {formattedContent}
          </div>
        </div>

        {/* Previous/Next Navigation */}
        {(previousNews || nextNews) && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-12 pt-8 border-t border-blue-border">
            {/* Previous News Button */}
            {previousNews ? (
              <Link href={`/news/${previousNews.slug}`}>
                <Button
                  variant="outline"
                  className="text-navy border-2 border-navy hover:bg-navy hover:text-blue-light transition-all duration-200 flex items-center gap-2 rounded-full px-6"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t.previousArticle}</span>
                </Button>
              </Link>
            ) : (
              <div />
            )}

            {/* Next News Button */}
            {nextNews ? (
              <Link href={`/news/${nextNews.slug}`}>
                <Button
                  variant="outline"
                  className="text-navy border-2 border-navy hover:bg-navy hover:text-blue-light transition-all duration-200 flex items-center gap-2 rounded-full px-6"
                >
                  <span>{t.nextArticle}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <div />
            )}
          </div>
        )}

        {/* Related News */}
        {relatedNews.length > 0 && (
          <section className="mt-16 pt-8 border-t border-blue-border">
            <h2 className="text-headline-medium font-bold text-navy mb-6">
              {t.relatedArticles}
            </h2>
            <div className="space-y-8 lg:space-y-12">
              {relatedNews.map((item, index) => {
                // Alternate layout for related news
                const layout = index % 2 === 0 ? "left" : "right"
                return (
                  <NewsItemComponent
                    key={item.slug}
                    newsItem={item}
                    layout={layout}
                  />
                )
              })}
            </div>
          </section>
        )}

        {/* Back to News Button */}
        <div className="mt-12 text-center">
          <Link href="/news">
            <Button
              variant="outline"
              className="text-navy border-2 border-navy hover:bg-navy hover:text-blue-light transition-all duration-200 rounded-full px-6"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t.backToNews}
            </Button>
          </Link>
        </div>
      </div>
    </article>
  )
}
