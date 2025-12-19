"use client"

import { BlogItemComponent } from "@/components/blog-item"
import { useLanguage } from "@/lib/i18n/language-context"
import type { BlogItem } from "@/lib/blogs"
import { useState, useMemo, useEffect, useRef } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"

type BlogsPageProps = {
  blogItems: BlogItem[]
}

const INITIAL_BLOGS_COUNT = 3
const LOAD_MORE_BLOGS_COUNT = 2

export function BlogsPage({ blogItems }: BlogsPageProps) {
  const { t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [displayedBlogs, setDisplayedBlogs] = useState<BlogItem[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const observerTarget = useRef<HTMLDivElement>(null)

  // Filter blogs by search
  const filteredBlogs = useMemo(() => {
    if (!searchQuery.trim()) return blogItems

    const query = searchQuery.toLowerCase().trim()
    return blogItems.filter(item =>
      item.title.toLowerCase().includes(query) ||
      item.excerpt.toLowerCase().includes(query) ||
      item.tags.some(tag => tag.toLowerCase().includes(query))
    )
  }, [blogItems, searchQuery])

  // Initialize with first page (3 items)
  useEffect(() => {
    const initialBlogs = filteredBlogs.slice(0, INITIAL_BLOGS_COUNT)
    setDisplayedBlogs(initialBlogs)
    setCurrentPage(1)
  }, [filteredBlogs])

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          const startIndex = displayedBlogs.length
          const endIndex = startIndex + LOAD_MORE_BLOGS_COUNT
          const nextBlogs = filteredBlogs.slice(startIndex, endIndex)

          if (nextBlogs.length > 0) {
            setIsLoading(true)
            // Random loading delay between 1-3 seconds for realistic UX
            const loadingTime = Math.floor(Math.random() * 2000) + 1000 // 1000ms to 3000ms
            setTimeout(() => {
              setDisplayedBlogs((prev) => {
                // Filter out any duplicates based on ID
                const existingIds = new Set(prev.map(item => item.id))
                const newItems = nextBlogs.filter(item => !existingIds.has(item.id))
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
  }, [currentPage, filteredBlogs, displayedBlogs.length, isLoading])

  const hasMoreBlogs = displayedBlogs.length < filteredBlogs.length

  return (
    <section className="bg-gradient-to-b from-blue-light to-blue-mid/20 py-20 w-full min-h-screen">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-display-medium sm:text-display-large font-bold text-navy mb-4 bg-gradient-to-r from-navy to-navy-dark bg-clip-text text-transparent">
            {t.blogsTitle}
          </h1>
          <p className="text-body-large text-blue-text max-w-2xl mx-auto leading-relaxed">
            {t.blogsSubtitle}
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

        {/* Blogs List */}
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-body-large text-navy-dark mb-2">
              {t.noBlogs}
            </p>
            {searchQuery && (
              <p className="text-body-medium text-blue-text opacity-70">
                {t.tryAdjustingFilters}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-10 lg:space-y-14">
            {displayedBlogs.map((item, index) => {
              // Alternate layout: even index = left image, odd index = right image
              const layout = index % 2 === 0 ? "left" : "right"
              return (
                <BlogItemComponent
                  key={item.id}
                  blogItem={item}
                  layout={layout}
                />
              )
            })}
          </div>
        )}

        {/* Infinite scroll trigger */}
        {hasMoreBlogs && (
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
        {!hasMoreBlogs && displayedBlogs.length > 0 && (
          <div className="text-center py-8">
            <p className="text-body-medium text-navy-dark opacity-70">
              Alle {filteredBlogs.length} {t.allArticlesDisplayed}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

