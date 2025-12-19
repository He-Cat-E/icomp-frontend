"use client"

import { useState } from "react"
import { useParams, notFound } from "next/navigation"
import { getBlogBySlug, getRelatedBlogs, getPreviousBlog, getNextBlog, formatBlogDate, type BlogItem } from "@/lib/blogs"
import { useLanguage } from "@/lib/i18n/language-context"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Calendar, Tag, User, Clock, Heart } from "lucide-react"
import { BlogItemComponent } from "@/components/blog-item"
import { BlogComments } from "@/components/blog-comments"
import { BlogShare } from "@/components/blog-share"
import { BlogAuthorCard } from "@/components/blog-author-card"
import { useToast } from "@/hooks/use-toast"

export default function BlogDetailPage() {
  const params = useParams()
  const { t } = useLanguage()
  const { toast } = useToast()
  const slug = params.slug as string

  const blogItem = getBlogBySlug(slug)

  if (!blogItem) {
    notFound()
  }

  const relatedBlogs = getRelatedBlogs(blogItem, 3)
  const previousBlog = getPreviousBlog(blogItem)
  const nextBlog = getNextBlog(blogItem)
  const [likes, setLikes] = useState(0)
  const [isLiked, setIsLiked] = useState(false)

  // Calculate reading time (average 200 words per minute)
  const wordCount = blogItem.content.split(/\s+/).length
  const readingTime = Math.ceil(wordCount / 200)

  const handleLike = () => {
    if (isLiked) {
      setLikes((prev) => prev - 1)
      setIsLiked(false)
      toast({
        title: "Info",
        description: "Gefällt mir entfernt",
      })
    } else {
      setLikes((prev) => prev + 1)
      setIsLiked(true)
      toast({
        title: "Erfolg",
        description: "Gefällt mir!",
      })
    }
  }

  // Parse markdown-like content
  const formattedContent = blogItem.content
    .split("\n\n")
    .map((paragraph, index) => {
      // Check if paragraph is a heading (starts with **)
      if (paragraph.trim().startsWith("**") && paragraph.trim().endsWith("**")) {
        const text = paragraph.trim().slice(2, -2)
        return (
          <h3 key={index} className="text-headline-small font-bold text-navy mt-8 mb-4">
            {text}
          </h3>
        )
      }
      // Regular paragraph
      const lines = paragraph.split("\n").map((line, lineIndex) => {
        // Simple bold formatting
        const parts = line.split(/(\*\*.*?\*\*)/g).map((part, partIndex) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={partIndex} className="font-semibold text-navy-dark">{part.slice(2, -2)}</strong>
          }
          return <span key={partIndex}>{part}</span>
        })
        return (
          <p key={lineIndex} className="text-body-large text-blue-text/90 mb-5 leading-relaxed">
            {parts}
          </p>
        )
      })
      return <div key={index}>{lines}</div>
    })

  return (
    <article className="bg-gradient-to-b from-blue-light via-blue-light to-blue-mid/20 py-16 sm:py-20 w-full min-h-screen">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-container">
        {/* Back Button */}
        <Link href="/blogs">
          <Button
            variant="ghost"
            className="mb-8 text-navy hover:text-navy-dark hover:bg-blue-mid/50 rounded-full px-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backToBlogs}
          </Button>
        </Link>

        {/* Header */}
        <header className="mb-12">
          {/* Meta Information Row 1 */}
          <div className="flex items-center gap-4 flex-wrap mb-6">
            <div className="flex items-center gap-2 text-body-medium text-blue-text/80">
              <Calendar className="h-5 w-5 text-navy/60" />
              <time dateTime={blogItem.publishedAt} className="font-medium">
                {formatBlogDate(blogItem.publishedAt)}
              </time>
            </div>
            <div className="flex items-center gap-2 text-body-medium text-blue-text/80">
              <Clock className="h-5 w-5 text-navy/60" />
              <span className="font-medium">{t.readingTime}: {readingTime} {t.minutes}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-display-small sm:text-display-medium lg:text-display-large font-bold text-navy mb-8 leading-tight bg-gradient-to-r from-navy to-navy-dark bg-clip-text text-transparent">
            {blogItem.title}
          </h1>

          {/* Meta Information Row 2 */}
          <div className="flex items-center justify-between gap-6 flex-wrap mb-6">
            <div className="flex items-center gap-6 flex-wrap text-body-medium text-blue-text/80">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-navy/60" />
                <span className="font-medium">{blogItem.author}</span>
              </div>
              {blogItem.tags.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <Tag className="h-5 w-5 text-navy/60" />
                  {blogItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-gradient-to-r from-blue-muted/40 to-blue-light/40 rounded-full text-body-small border border-navy/10 font-medium text-navy"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={handleLike}
                variant="outline"
                className={`rounded-full px-4 border-2 transition-all ${
                  isLiked
                    ? "bg-navy border-navy text-blue-light hover:bg-navy-dark"
                    : "border-navy text-navy hover:bg-navy hover:text-blue-light"
                }`}
              >
                <Heart className={`h-4 w-4 mr-2 ${isLiked ? "fill-current" : ""}`} />
                {likes > 0 && <span className="mr-1">{likes}</span>}
                {t.likes}
              </Button>
              <BlogShare title={blogItem.title} slug={blogItem.slug} />
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {blogItem.image && (
          <div className="relative w-full h-72 sm:h-96 lg:h-[500px] mb-10 rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={blogItem.image}
              alt={blogItem.imageAlt || blogItem.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1440px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <article className="bg-blue-light/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 lg:p-16 shadow-xl border border-blue-border/30">
            <div className="max-w-none mx-auto">
              <div className="text-body-large text-blue-text/90 leading-relaxed">
                {formattedContent}
              </div>
            </div>
          </article>
        </div>

        {/* Author Card */}
        <div className="mb-12">
          <BlogAuthorCard author={blogItem.author} />
        </div>

        {/* Previous/Next Navigation */}
        {(previousBlog || nextBlog) && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-12 pt-10 border-t-2 border-blue-border/50">
            {previousBlog ? (
              <Link href={`/blogs/${previousBlog.slug}`}>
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

            {nextBlog ? (
              <Link href={`/blogs/${nextBlog.slug}`}>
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

        {/* Comments Section */}
        <BlogComments blogSlug={blogItem.slug} />

        {/* Related Blogs */}
        {relatedBlogs.length > 0 && (
          <section className="mt-20 pt-12 border-t-2 border-blue-border/50">
            <h2 className="text-headline-large font-bold text-navy mb-10 bg-gradient-to-r from-navy to-navy-dark bg-clip-text text-transparent">
              {t.relatedArticles}
            </h2>
            <div className="space-y-10 lg:space-y-14">
              {relatedBlogs.map((item, index) => {
                const layout = index % 2 === 0 ? "left" : "right"
                return (
                  <BlogItemComponent
                    key={item.slug}
                    blogItem={item}
                    layout={layout}
                  />
                )
              })}
            </div>
          </section>
        )}

        {/* Back to Blogs Button */}
        <div className="mt-16 text-center">
          <Link href="/blogs">
            <Button
              variant="outline"
              className="text-navy border-2 border-navy hover:bg-navy hover:text-blue-light rounded-full px-8"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t.backToBlogs}
            </Button>
          </Link>
        </div>
      </div>
    </article>
  )
}

