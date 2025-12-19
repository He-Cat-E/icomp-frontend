"use client"

import { NewsItemComponent } from "@/components/news-item"
import { useLanguage } from "@/lib/i18n/language-context"
import type { NewsItem } from "@/lib/news"
import { useState, useMemo, useEffect, useRef } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"

type NewsPageProps = {
  newsItems: NewsItem[]
}

const INITIAL_NEWS_COUNT = 3
const LOAD_MORE_NEWS_COUNT = 2

export function NewsPage({ newsItems }: NewsPageProps) {
  const { t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [displayedNews, setDisplayedNews] = useState<NewsItem[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const observerTarget = useRef<HTMLDivElement>(null)

  // Filter news by search
  const filteredNews = useMemo(() => {
    if (!searchQuery.trim()) return newsItems

    const query = searchQuery.toLowerCase().trim()
    return newsItems.filter(item =>
      item.title.toLowerCase().includes(query) ||
      item.excerpt.toLowerCase().includes(query) ||
      item.tags.some(tag => tag.toLowerCase().includes(query))
    )
  }, [newsItems, searchQuery])

  // Initialize with first page (3 items)
  useEffect(() => {
    const initialNews = filteredNews.slice(0, INITIAL_NEWS_COUNT)
    setDisplayedNews(initialNews)
    setCurrentPage(1)
  }, [filteredNews])

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          const startIndex = displayedNews.length
          const endIndex = startIndex + LOAD_MORE_NEWS_COUNT
          const nextNews = filteredNews.slice(startIndex, endIndex)

          if (nextNews.length > 0) {
            setIsLoading(true)
            // Random loading delay between 1-3 seconds for realistic UX
            const loadingTime = Math.floor(Math.random() * 2000) + 1000 // 1000ms to 3000ms
            setTimeout(() => {
              setDisplayedNews((prev) => {
                // Filter out any duplicates that might already exist
                const existingSlugs = new Set(prev.map(item => item.slug))
                const newItems = nextNews.filter(item => !existingSlugs.has(item.slug))
                return [...prev, ...newItems]
              })
              setCurrentPage((prev) => prev + 1)
              setIsLoading(false)
            }, loadingTime)
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "200px",
      }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [currentPage, filteredNews, displayedNews.length, isLoading])

  const hasMoreNews = displayedNews.length < filteredNews.length

  return (
    <section className="bg-blue-light py-16 w-full min-h-screen">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-container">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-display-medium sm:text-display-large font-bold text-navy mb-3">
            {t.newsTitle}
          </h1>
          <p className="text-body-large text-blue-text max-w-2xl mx-auto">
            {t.newsSubtitle}
          </p>
        </div>

        {/* Search */}
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-text pointer-events-none" />
            <Input
              type="search"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 pr-10 h-12 bg-blue-mid border-blue-border/50 focus:border-navy transition-all duration-200 placeholder:text-blue-text/60 text-body-large rounded-full"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-text hover:text-navy transition-colors"
                aria-label="Clear search"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* News List */}
        {filteredNews.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-body-large text-navy-dark mb-2">
              {t.noNews}
            </p>
            {searchQuery && (
              <p className="text-body-medium text-blue-text opacity-70">
                {t.tryAdjustingFilters}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-8 lg:space-y-12 w-full">
            {displayedNews.map((item, index) => {
              // Alternate layout: even index = left image, odd index = right image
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
        )}

        {/* Infinite scroll trigger */}
        {hasMoreNews && (
          <div
            ref={observerTarget}
            className="h-24 flex items-center justify-center mt-24 my-6"
          >
            {isLoading ? (
              <div className="flex flex-col items-center gap-3">
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 border-4 border-navy/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-navy border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-body-medium text-navy-dark font-medium">
                  Loading more articles...
                </p>
                <p className="text-body-small text-blue-text opacity-60">
                  Please wait a moment
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="w-2 h-2 bg-navy rounded-full animate-bounce"></div>
                <p className="text-body-medium text-navy-dark opacity-60">
                  Scroll for more articles
                </p>
              </div>
            )}
          </div>
        )}

        {/* End message */}
        {!hasMoreNews && displayedNews.length > 0 && (
          <div className="text-center py-8">
            <p className="text-body-medium text-navy-dark opacity-70">
              Alle {filteredNews.length} {t.allArticlesDisplayed}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
