"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n/language-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { User, Mail, MessageSquare, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

type Comment = {
  id: string
  name: string
  email: string
  comment: string
  date: string
}

type BlogCommentsProps = {
  blogSlug: string
}

export function BlogComments({ blogSlug }: BlogCommentsProps) {
  const { t } = useLanguage()
  const { toast } = useToast()
  const [comments, setComments] = useState<Comment[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: "",
  })
  const [showForm, setShowForm] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.comment) {
      toast({
        title: "Fehler",
        description: "Bitte füllen Sie alle Felder aus",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      const newComment: Comment = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        comment: formData.comment,
        date: new Date().toISOString(),
      }

      setComments((prev) => [newComment, ...prev])
      setFormData({ name: "", email: "", comment: "" })
      setShowForm(false)
      setIsSubmitting(false)
      toast({
        title: "Erfolg",
        description: t.thanksForComment,
      })
    }, 1000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("de-DE", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <section className="mt-16 pt-12 border-t-2 border-blue-border/50">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-headline-large font-bold text-navy bg-gradient-to-r from-navy to-navy-dark bg-clip-text text-transparent">
          {t.comments} ({comments.length})
        </h2>
        {!showForm && (
          <Button
            onClick={() => setShowForm(true)}
            className="bg-navy hover:bg-navy-dark text-blue-light rounded-full px-6"
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            {t.leaveComment}
          </Button>
        )}
      </div>

      {/* Comment Form */}
      {showForm && (
        <div className="bg-blue-mid/30 backdrop-blur-sm rounded-2xl p-6 sm:p-8 mb-10 border border-blue-border/30">
          <h3 className="text-headline-small font-bold text-navy mb-6">{t.writeComment}</h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="name" className="text-body-medium text-navy mb-2 block">
                  {t.yourName} *
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="pl-10 h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                    placeholder={t.yourName}
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="email" className="text-body-medium text-navy mb-2 block">
                  {t.yourEmail} *
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-text pointer-events-none" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="pl-10 h-11 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60"
                    placeholder={t.yourEmail}
                    required
                  />
                </div>
              </div>
            </div>
            <div>
              <Label htmlFor="comment" className="text-body-medium text-navy mb-2 block">
                {t.yourComment} *
              </Label>
              <Textarea
                id="comment"
                name="comment"
                value={formData.comment}
                onChange={handleInputChange}
                className="min-h-32 bg-blue-light border-blue-border/50 focus:border-navy text-navy placeholder:text-blue-text/60 resize-none"
                placeholder={t.yourComment}
                required
              />
            </div>
            <div className="flex items-center gap-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-navy hover:bg-navy-dark text-blue-light rounded-full px-8"
              >
                <Send className="h-4 w-4 mr-2" />
                {isSubmitting ? t.loading : t.postComment}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setShowForm(false)
                  setFormData({ name: "", email: "", comment: "" })
                }}
                className="text-navy hover:text-navy-dark rounded-full"
              >
                {t.cancel}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Comments List */}
      {comments.length === 0 ? (
        <div className="text-center py-12 bg-blue-mid/20 rounded-2xl">
          <MessageSquare className="h-12 w-12 text-blue-text/40 mx-auto mb-4" />
          <p className="text-body-large text-blue-text/70">{t.noComments}</p>
          {!showForm && (
            <Button
              onClick={() => setShowForm(true)}
              variant="outline"
              className="mt-4 text-navy border-navy hover:bg-navy hover:text-blue-light rounded-full"
            >
              {t.leaveComment}
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-blue-mid/20 backdrop-blur-sm rounded-xl p-6 border border-blue-border/30"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="text-body-large font-semibold text-navy mb-1">{comment.name}</h4>
                  <p className="text-body-small text-blue-text/70">{formatDate(comment.date)}</p>
                </div>
              </div>
              <p className="text-body-medium text-blue-text leading-relaxed whitespace-pre-wrap">
                {comment.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

