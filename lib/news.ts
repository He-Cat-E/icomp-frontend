export interface NewsItem {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  tags: string[]
  author: string
  publishedAt: string // ISO date string
  updatedAt?: string // ISO date string
  featured: boolean
  image?: string
  imageAlt?: string
}

export const newsItems: NewsItem[] = [
  {
    id: "1",
    title: "Neue ACA1234 Beschleunigerkarte für Amiga 1200 verfügbar",
    slug: "neue-aca1234-beschleunigerkarte-amiga-1200",
    excerpt: "Wir freuen uns, die neue ACA1234 Beschleunigerkarte anzukündigen, die erhebliche Performance-Verbesserungen für Ihren Amiga 1200 bietet.",
    content: `Die neue ACA1234 Beschleunigerkarte ist jetzt verfügbar und bietet erhebliche Performance-Verbesserungen für Ihren Amiga 1200. Diese Karte wurde mit modernster Technologie entwickelt und bietet:

**Hauptmerkmale:**
- Hohe CPU-Performance für verbesserte Anwendungsgeschwindigkeit
- Erweiterte Speicherkapazität
- Volle Kompatibilität mit bestehender Amiga-Software
- Optimierte Cache-Architektur

Die ACA1234 ist die perfekte Wahl für Amiga-Enthusiasten, die ihre Systeme aufrüsten möchten, ohne Kompatibilität zu opfern. Die Karte wird sorgfältig in Deutschland produziert und unterliegt unseren hohen Qualitätsstandards.

Bestellen Sie jetzt und erleben Sie die Zukunft der Amiga-Performance!`,
    tags: ["amiga", "accelerator", "amiga-1200", "hardware"],
    author: "Individual Computers",
    publishedAt: "2024-12-15T10:00:00Z",
    featured: true,
    image: "/amiga-expansion-card-red-pcb.jpg",
    imageAlt: "ACA1234 Beschleunigerkarte für Amiga 1200"
  },
  {
    id: "2",
    title: "C64 Reloaded MK2 - Jetzt mit erweitertem Speicher",
    slug: "c64-reloaded-mk2-erweiterter-speicher",
    excerpt: "Die C64 Reloaded MK2 ist jetzt mit optionalem erweitertem Speicher erhältlich. Ideal für Retro-Computing-Enthusiasten.",
    content: `Die C64 Reloaded MK2 hat sich als einer unserer beliebtesten Produkte etabliert. Wir freuen uns, nun eine Variante mit erweitertem Speicher anzubieten.

**Neue Speicheroptionen:**
- Standard-Version: 64KB RAM
- Erweiterte Version: 256KB RAM (neu!)

Diese Erweiterung ermöglicht es, modernere Software zu nutzen und macht die C64 Reloaded MK2 noch vielseitiger. Die Karte behält dabei vollständige Kompatibilität mit allen Standard-C64-Programmen.

Die erweiterte Speicherversion ist ab sofort bestellbar.`,
    tags: ["commodore", "c64", "hardware", "memory"],
    author: "Individual Computers",
    publishedAt: "2024-12-10T14:30:00Z",
    featured: true,
    image: "/retro-computer-circuit-board-blue.jpg",
    imageAlt: "C64 Reloaded MK2 mit erweitertem Speicher"
  },
  {
    id: "3",
    title: "Software-Update für X-Surf 100 verfügbar",
    slug: "software-update-x-surf-100",
    excerpt: "Ein neues Software-Update für die X-Surf 100 Netzwerkkarte verbessert die Stabilität und Performance erheblich.",
    content: `Wir haben ein wichtiges Software-Update für die X-Surf 100 Netzwerkkarte veröffentlicht. Dieses Update bringt mehrere Verbesserungen:

**Update-Highlights:**
- Verbesserte Netzwerkstabilität
- Höhere Übertragungsgeschwindigkeiten
- Unterstützung für neuere Netzwerkprotokolle
- Bugfixes und Performance-Optimierungen

Das Update kann kostenlos von unserer Website heruntergeladen werden. Bitte beachten Sie die Installationsanleitung in der Dokumentation.

**Wichtig:** Erstellen Sie vor dem Update eine Sicherung Ihrer aktuellen Konfiguration.`,
    tags: ["x-surf", "software", "update", "network"],
    author: "Individual Computers",
    publishedAt: "2024-12-05T09:15:00Z",
    featured: false,
    image: "/amiga-600-adapter-connector.jpg",
    imageAlt: "X-Surf 100 Netzwerkkarte"
  },
  {
    id: "4",
    title: "Weihnachts-Versandhinweise 2024",
    slug: "weihnachts-versandhinweise-2024",
    excerpt: "Wichtige Informationen zu Versandzeiten und Bestellfristen für die Weihnachtszeit.",
    content: `Um sicherzustellen, dass Ihre Bestellungen rechtzeitig zu Weihnachten ankommen, bitten wir Sie, die folgenden Versandhinweise zu beachten:

**Bestellfristen:**
- Inland (Deutschland): Bestellungen bis 18. Dezember
- EU: Bestellungen bis 13. Dezember
- International: Bestellungen bis 6. Dezember

**Versandzeiten:**
Bitte beachten Sie, dass die Versandzeiten während der Feiertage verlängert sein können. Wir empfehlen dringend, so früh wie möglich zu bestellen.

Unser Team arbeitet hart daran, alle Bestellungen so schnell wie möglich zu bearbeiten. Vielen Dank für Ihr Verständnis!`,
    tags: ["shipping", "christmas", "holiday"],
    author: "Individual Computers",
    publishedAt: "2024-11-28T12:00:00Z",
    featured: false,
    image: "/red-computer-expansion-card.jpg",
    imageAlt: "Weihnachts-Versandhinweise"
  },
  {
    id: "5",
    title: "Neue Dokumentation: Amiga 500 Upgrade-Guide",
    slug: "neue-dokumentation-amiga-500-upgrade-guide",
    excerpt: "Wir haben einen umfassenden Upgrade-Guide für den Amiga 500 veröffentlicht. Erfahren Sie, wie Sie Ihr System optimal aufrüsten können.",
    content: `Wir freuen uns, einen neuen umfassenden Upgrade-Guide für den Amiga 500 zu veröffentlichen. Dieser Guide wurde von unserem technischen Team erstellt und deckt alle wichtigen Aspekte der Systemaufrüstung ab.

**Was Sie im Guide finden:**
- Übersicht über verfügbare Upgrade-Optionen
- Schritt-für-Schritt-Anleitungen
- Kompatibilitätshinweise
- Empfehlungen für verschiedene Anwendungsfälle
- Troubleshooting-Tipps

Der Guide ist kostenlos in unserem Wiki verfügbar und wird regelmäßig aktualisiert. Wir hoffen, dass er Ihnen bei der Aufrüstung Ihres Amiga 500 hilft!`,
    tags: ["amiga-500", "documentation", "upgrade", "guide"],
    author: "Individual Computers",
    publishedAt: "2024-11-20T11:00:00Z",
    featured: false,
    image: "/amiga-512-expansion-card.jpg",
    imageAlt: "Amiga 500 Upgrade-Guide"
  },
  {
    id: "6",
    title: "Vintage Computer Festival - Wir sind dabei!",
    slug: "vintage-computer-festival-2024",
    excerpt: "Besuchen Sie uns auf dem Vintage Computer Festival 2024! Wir präsentieren unsere neuesten Produkte und stehen für Fragen zur Verfügung.",
    content: `Wir freuen uns, am Vintage Computer Festival 2024 teilzunehmen! Das Festival findet am 15. und 16. März 2025 in München statt.

**Was Sie erwartet:**
- Präsentation unserer neuesten Produkte
- Live-Demonstrationen
- Technische Beratung durch unser Team
- Exklusive Show-Angebote

Unser Stand wird verschiedene Amiga- und Commodore-Systeme zum Testen bereithalten. Kommen Sie vorbei und treffen Sie das Team von Individual Computers!

**Wann:** 15.-16. März 2025
**Wo:** München, MOC Veranstaltungscenter

Wir freuen uns auf Ihren Besuch!`,
    tags: ["event", "festival", "vintage", "munich"],
    author: "Individual Computers",
    publishedAt: "2024-11-15T10:00:00Z",
    featured: true,
    image: "/retro-computer-circuit-board-blue.jpg",
    imageAlt: "Vintage Computer Festival 2024"
  }
]

/**
 * Get all news items
 */
export function getAllNews(): NewsItem[] {
  return newsItems.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

/**
 * Get featured news items
 */
export function getFeaturedNews(): NewsItem[] {
  return newsItems
    .filter(item => item.featured)
    .sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
}

/**
 * Get news item by slug
 */
export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find(item => item.slug === slug)
}

/**
 * Get news by tag
 */
export function getNewsByTag(tag: string): NewsItem[] {
  return newsItems
    .filter(item => item.tags.includes(tag.toLowerCase()))
    .sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
}

/**
 * Search news items
 */
export function searchNews(query: string): NewsItem[] {
  const lowerQuery = query.toLowerCase().trim()
  if (!lowerQuery) return getAllNews()
  
  return newsItems.filter(item => 
    item.title.toLowerCase().includes(lowerQuery) ||
    item.excerpt.toLowerCase().includes(lowerQuery) ||
    item.content.toLowerCase().includes(lowerQuery) ||
    item.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  ).sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

/**
 * Get related news items
 */
export function getRelatedNews(currentNews: NewsItem, limit: number = 3): NewsItem[] {
  const related = newsItems.filter(item => 
    item.id !== currentNews.id &&
    item.tags.some(tag => currentNews.tags.includes(tag))
  )
  
  return related
    .sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, limit)
}

/**
 * Get previous news item (older article)
 */
export function getPreviousNews(currentNews: NewsItem): NewsItem | undefined {
  const sortedNews = getAllNews()
  const currentIndex = sortedNews.findIndex(item => item.id === currentNews.id)
  
  if (currentIndex === -1 || currentIndex === sortedNews.length - 1) {
    return undefined // Current item not found or it's the oldest (last in sorted array)
  }
  
  return sortedNews[currentIndex + 1]
}

/**
 * Get next news item (newer article)
 */
export function getNextNews(currentNews: NewsItem): NewsItem | undefined {
  const sortedNews = getAllNews()
  const currentIndex = sortedNews.findIndex(item => item.id === currentNews.id)
  
  if (currentIndex === -1 || currentIndex === 0) {
    return undefined // Current item not found or it's the newest (first in sorted array)
  }
  
  return sortedNews[currentIndex - 1]
}

/**
 * Format date for display
 */
export function formatNewsDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("de-DE", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date)
}
