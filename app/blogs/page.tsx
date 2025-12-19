"use client"

import { BlogsPage as BlogsPageComponent } from "@/components/blogs"
import { getAllBlogs } from "@/lib/blogs"

export default function BlogsListPage() {
  const blogItems = getAllBlogs()

  return <BlogsPageComponent blogItems={blogItems} />
}

