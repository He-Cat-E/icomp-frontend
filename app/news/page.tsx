"use client"

import { NewsPage as NewsPageComponent } from "@/components/news"
import { getAllNews } from "@/lib/news"

export default function NewsListPage() {
  const newsItems = getAllNews()

  return <NewsPageComponent newsItems={newsItems} />
}

