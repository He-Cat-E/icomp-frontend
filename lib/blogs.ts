export interface BlogItem {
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

export const blogItems: BlogItem[] = [
  {
    id: "1",
    title: "Amiga 500 - Ein Klassiker neu entdeckt",
    slug: "amiga-500-klassiker-neu-entdeckt",
    excerpt: "Eine tiefgehende Betrachtung des Amiga 500 und wie moderne Hardware-Upgrades diesen legendären Computer wiederbeleben.",
    content: `Der Amiga 500 war ein Meilenstein in der Computer-Geschichte. Mit seinem bahnbrechenden Grafik- und Sound-Chipset revolutionierte er die Heimcomputerszene der späten 1980er Jahre.

**Die Geschichte des Amiga 500**

Der Amiga 500 wurde 1987 von Commodore auf den Markt gebracht und wurde schnell zu einem der beliebtesten Heimcomputer seiner Zeit. Sein Design war elegant, kompakt und leistungsstark.

**Moderne Upgrade-Optionen**

Heute, mehr als 30 Jahre später, erleben wir eine Renaissance der Retro-Computing-Szene. Moderne Upgrade-Karten wie die ACA500plus ermöglichen es, den Amiga 500 auf moderne Standards zu bringen, während die Authentizität erhalten bleibt.

**Warum der Amiga 500 noch heute relevant ist**

Nicht nur Nostalgie macht den Amiga 500 interessant. Seine Architektur war ihrer Zeit so weit voraus, dass viele Konzepte noch heute in modernen Systemen zu finden sind.`,
    tags: ["amiga", "retro-computing", "hardware", "nostalgie"],
    author: "Individual Computers",
    publishedAt: "2024-12-12T10:00:00Z",
    featured: true,
    image: "/retro-computer-circuit-board-blue.jpg",
    imageAlt: "Amiga 500 Retro Computer"
  },
  {
    id: "2",
    title: "Die Kunst des Retro-Computing: Warum alte Hardware noch wichtig ist",
    slug: "kunst-retro-computing-alte-hardware",
    excerpt: "Ein Blick darauf, warum Retro-Computing mehr ist als nur Nostalgie - es ist eine wichtige kulturelle und technische Bewegung.",
    content: `Retro-Computing ist längst nicht mehr nur eine Nische für Enthusiasten. Es hat sich zu einer ernsthaften Bewegung entwickelt, die Technikgeschichte bewahrt und gleichzeitig Innovation fördert.

**Die Bedeutung von Retro-Computing**

Retro-Computing hilft uns zu verstehen, wie sich Technologie entwickelt hat. Durch das Studium alter Systeme können wir lernen, wie innovative Lösungen für komplexe Probleme entwickelt wurden.

**Die Community**

Die Retro-Computing-Community ist lebendig und aktiv. Entwickler arbeiten kontinuierlich an neuen Hardware-Upgrades, Software-Tools und Community-Projekten, die alte Systeme mit modernen Möglichkeiten verbinden.

**Zukunft des Retro-Computings**

Mit der wachsenden Popularität von Retro-Gaming und Nostalgie für frühere Technologie-Ären wird Retro-Computing weiterhin relevant bleiben. Es ist eine Brücke zwischen Vergangenheit und Zukunft.`,
    tags: ["retro-computing", "community", "technologie"],
    author: "Individual Computers",
    publishedAt: "2024-12-08T14:20:00Z",
    featured: true,
    image: "/retro-computer-circuit-board-blue.jpg",
    imageAlt: "Retro Computer Circuit Board"
  },
  {
    id: "3",
    title: "Optimierung Ihres Amiga 1200: Ein praktischer Guide",
    slug: "optimierung-amiga-1200-praktischer-guide",
    excerpt: "Praktische Tipps und Tricks zur Optimierung Ihres Amiga 1200 Systems für maximale Performance und Kompatibilität.",
    content: `Der Amiga 1200 ist ein vielseitiges System, das mit den richtigen Upgrades und Optimierungen zu einem leistungsstarken Retro-Computing-System wird.

**Grundlegende Optimierungen**

Beginnen Sie mit den Grundlagen: Speicher-Erweiterungen, schnelle Festplatten und moderne Netzwerk-Lösungen. Diese Upgrades machen den größten Unterschied in der täglichen Nutzung.

**Hardware-Upgrades**

- Beschleunigerkarten für CPU-Performance
- Speicher-Erweiterungen für mehr RAM
- Netzwerkkarten für Internet-Zugang
- USB-Lösungen für moderne Peripherie

**Software-Optimierung**

Neben Hardware spielt auch die Software eine wichtige Rolle. Moderne Betriebssystem-Versionen und optimierte Treiber können die Performance erheblich verbessern.

**Maintenance und Pflege**

Regelmäßige Wartung hält Ihr System in Top-Form. Saubere Kontakte, neue Kondensatoren und ordentliche Kabel-Management verlängern die Lebensdauer erheblich.`,
    tags: ["amiga-1200", "optimierung", "upgrade", "anleitung"],
    author: "Individual Computers",
    publishedAt: "2024-12-03T09:30:00Z",
    featured: false,
    image: "/amiga-expansion-card-red-pcb.jpg",
    imageAlt: "Amiga Expansion Card"
  },
  {
    id: "4",
    title: "Commodore 64: Von der Legende zur Moderne",
    slug: "commodore-64-legende-zur-moderne",
    excerpt: "Wie moderne Hardware-Projekte den Commodore 64 für eine neue Generation zugänglich machen.",
    content: `Der Commodore 64 ist der meistverkaufte Heimcomputer aller Zeiten. Mehr als 30 Jahre nach seiner Einführung erlebt er eine bemerkenswerte Wiedergeburt.

**Die Wiedergeburt**

Moderne Projekte wie die C64 Reloaded-Serie bringen den Klassiker zurück - mit verbesserter Zuverlässigkeit und modernen Features, während die komplette Kompatibilität erhalten bleibt.

**Moderne Features für einen Klassiker**

- Erweiterter Speicher
- Verbesserte Grafik-Optionen
- Moderne Speicher-Lösungen
- Netzwerk-Funktionalität

**Die Community heute**

Die C64-Community ist so aktiv wie nie zuvor. Neue Spiele, Demos und Anwendungen werden kontinuierlich entwickelt, und die Hardware wird ständig verbessert.

**Warum der C64 noch heute wichtig ist**

Der Commodore 64 lehrt uns viel über effiziente Programmierung und Hardware-Design. Seine Einfachheit macht ihn zu einem perfekten Lern-Tool für angehende Entwickler.`,
    tags: ["commodore", "c64", "retro", "hardware"],
    author: "Individual Computers",
    publishedAt: "2024-11-25T11:15:00Z",
    featured: false,
    image: "/retro-computer-circuit-board-blue.jpg",
    imageAlt: "Commodore 64 Circuit Board"
  },
  {
    id: "5",
    title: "AmigaOS 3.2: Ein modernes Betriebssystem für klassische Hardware",
    slug: "amigaos-32-modernes-betriebssystem",
    excerpt: "Die neueste Version von AmigaOS bringt moderne Features und verbesserte Performance auf klassische Amiga-Systeme.",
    content: `AmigaOS 3.2 ist eine bedeutende Weiterentwicklung des klassischen Amiga-Betriebssystems. Diese Version bringt zahlreiche Verbesserungen und moderne Features auf Hardware, die mehr als 30 Jahre alt ist.

**Was ist neu in AmigaOS 3.2**

Die neue Version bietet verbesserte Hardware-Unterstützung, erweiterte Dateisystem-Features und eine modernisierte Benutzeroberfläche. Viele Funktionen, die früher nur mit zusätzlicher Software möglich waren, sind jetzt integriert.

**Kompatibilität und Performance**

AmigaOS 3.2 läuft auf allen klassischen Amiga-Modellen und wird von der Community aktiv unterstützt. Die Performance-Verbesserungen machen selbst ältere Systeme wieder deutlich schneller.

**Die Zukunft des AmigaOS**

Mit AmigaOS 3.2 beweist die Amiga-Community, dass klassische Systeme noch lange nicht am Ende sind. Kontinuierliche Entwicklung und Verbesserungen halten die Plattform lebendig.`,
    tags: ["amigaos", "software", "betriebssystem", "amiga"],
    author: "Individual Computers",
    publishedAt: "2024-11-18T15:45:00Z",
    featured: false,
    image: "/amiga-expansion-card-red-pcb.jpg",
    imageAlt: "AmigaOS 3.2 Screenshot"
  },
  {
    id: "6",
    title: "USB-Lösungen für Amiga: Moderne Peripherie für Retro-Computer",
    slug: "usb-loesungen-amiga-moderne-peripherie",
    excerpt: "Wie Sie moderne USB-Geräte wie Mäuse, Tastaturen und Speichermedien mit Ihrem Amiga verwenden können.",
    content: `Die Verwendung moderner USB-Peripherie auf klassischen Amiga-Systemen war lange Zeit eine Herausforderung. Moderne USB-Lösungen machen dies nun möglich.

**USB-Adapter für Amiga**

Spezielle USB-Adapter ermöglichen den Anschluss moderner USB-Geräte an Amiga-Systeme. Diese Lösungen werden von der Community aktiv entwickelt und unterstützt.

**Unterstützte Geräte**

- USB-Mäuse und -Tastaturen
- USB-Speichersticks und -Festplatten
- USB-Netzwerk-Adapter
- USB-Soundkarten und andere Peripherie

**Vorteile moderner Peripherie**

Der Einsatz moderner USB-Geräte macht den Amiga nicht nur praktischer, sondern auch zukunftssicher. USB-Geräte sind preiswerter und leichter verfügbar als alte Amiga-Peripherie.

**Installation und Konfiguration**

Die Einrichtung ist in der Regel einfach und gut dokumentiert. Die Community bietet umfassende Unterstützung bei Fragen und Problemen.`,
    tags: ["usb", "peripherie", "amiga", "hardware"],
    author: "Individual Computers",
    publishedAt: "2024-11-10T09:20:00Z",
    featured: false,
    image: "/retro-computer-circuit-board-blue.jpg",
    imageAlt: "USB Adapter für Amiga"
  },
  {
    id: "7",
    title: "Netzwerk-Integration: Amiga im 21. Jahrhundert",
    slug: "netzwerk-integration-amiga-21-jahrhundert",
    excerpt: "Wie Sie Ihren Amiga mit dem Internet verbinden und moderne Netzwerkdienste nutzen können.",
    content: `Die Verbindung eines klassischen Amiga mit dem Internet war früher komplex und teuer. Heute gibt es moderne und erschwingliche Lösungen.

**Netzwerk-Hardware**

Moderne Netzwerkkarten für Amiga-Systeme unterstützen Fast Ethernet und sind einfach zu installieren. Diese Karten werden aktiv weiterentwickelt und unterstützt.

**Internet-Software**

Es gibt moderne Browser und Netzwerk-Tools für AmigaOS, die den Zugang zum modernen Internet ermöglichen. Während nicht alle modernen Webseiten perfekt funktionieren, sind die meisten grundlegenden Funktionen verfügbar.

**Praktische Anwendungen**

- E-Mail-Zugriff
- FTP- und SSH-Verbindungen
- Cloud-Speicher-Zugriff
- Retro-Software-Downloads
- Community-Websites

**Die Zukunft**

Die Netzwerk-Integration macht den Amiga zu einem vollwertigen Teil der modernen Computer-Welt, während die klassische Erfahrung erhalten bleibt.`,
    tags: ["netzwerk", "internet", "amiga", "connectivity"],
    author: "Individual Computers",
    publishedAt: "2024-11-02T13:30:00Z",
    featured: true,
    image: "/amiga-expansion-card-red-pcb.jpg",
    imageAlt: "Amiga Netzwerkkarte"
  },
  {
    id: "8",
    title: "FPGA-Lösungen: Die Zukunft der Retro-Computing-Hardware",
    slug: "fpga-loesungen-zukunft-retro-computing",
    excerpt: "Field-Programmable Gate Arrays revolutionieren die Retro-Computing-Szene mit perfekter Hardware-Kompatibilität.",
    content: `FPGA-Technologie ermöglicht es, klassische Computer-Hardware in modernen Chips nachzubilden. Diese Lösung bietet perfekte Kompatibilität bei moderner Zuverlässigkeit.

**Was sind FPGAs**

Field-Programmable Gate Arrays sind programmierbare Chips, die klassische Hardware präzise emulieren können. Im Gegensatz zu Software-Emulatoren arbeiten sie auf Hardware-Ebene.

**Vorteile von FPGA-Lösungen**

- Perfekte Kompatibilität
- Moderne Zuverlässigkeit
- Geringerer Stromverbrauch
- Erweiterte Funktionen möglich
- Aktive Entwickler-Community

**Bekannte FPGA-Projekte**

Projekte wie die MiSTer-Plattform und spezielle Amiga-FPGA-Boards zeigen das Potenzial dieser Technologie. Sie bringen klassische Computer zu modernen Standards.

**Die Zukunft**

FPGA-Lösungen werden die Retro-Computing-Szene weiter prägen. Sie ermöglichen es, klassische Hardware-Erfahrungen zu bewahren und gleichzeitig moderne Verbesserungen zu nutzen.`,
    tags: ["fpga", "hardware", "retro-computing", "technologie"],
    author: "Individual Computers",
    publishedAt: "2024-10-25T11:00:00Z",
    featured: false,
    image: "/retro-computer-circuit-board-blue.jpg",
    imageAlt: "FPGA Board"
  },
  {
    id: "9",
    title: "Amiga-Gaming heute: Neue Spiele für alte Hardware",
    slug: "amiga-gaming-heute-neue-spiele",
    excerpt: "Die Amiga-Spiele-Szene ist lebendiger denn je. Entdecken Sie neue Spiele, die speziell für klassische Amiga-Systeme entwickelt werden.",
    content: `Während viele Retro-Computing-Enthusiasten alte Spiele genießen, entwickelt die Community auch kontinuierlich neue Spiele für klassische Amiga-Systeme.

**Moderne Amiga-Spiele-Entwicklung**

Entwickler weltweit erstellen neue Spiele für Amiga-Systeme. Diese nutzen die klassische Hardware optimal aus und zeigen, was auch heute noch möglich ist.

**Beliebte neue Genres**

- Platformer
- Puzzle-Spiele
- Retro-Style-Action-Games
- Strategie-Spiele
- Demos und Technik-Demonstrationen

**Indie-Entwickler-Szene**

Die Amiga-Indie-Szene ist aktiv und kreativ. Entwickler teilen ihre Spiele oft kostenlos oder zu fairen Preisen mit der Community.

**Wie Sie neue Spiele finden**

- Community-Websites
- Retro-Computing-Messen
- Entwickler-Foren
- Download-Portale

**Die Zukunft des Amiga-Gamings**

Solange es eine engagierte Community gibt, wird die Amiga-Spiele-Entwicklung weitergehen. Neue Spiele halten die Plattform lebendig und zeigen ihr ungenutztes Potenzial.`,
    tags: ["gaming", "spiele", "amiga", "community"],
    author: "Individual Computers",
    publishedAt: "2024-10-15T16:20:00Z",
    featured: false,
    image: "/amiga-expansion-card-red-pcb.jpg",
    imageAlt: "Amiga Gaming"
  }
]

/**
 * Get all blog items
 */
export function getAllBlogs(): BlogItem[] {
  return blogItems.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

/**
 * Get featured blog items
 */
export function getFeaturedBlogs(): BlogItem[] {
  return blogItems
    .filter(item => item.featured)
    .sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
}

/**
 * Get blog item by slug
 */
export function getBlogBySlug(slug: string): BlogItem | undefined {
  return blogItems.find(item => item.slug === slug)
}

/**
 * Get blog by tag
 */
export function getBlogByTag(tag: string): BlogItem[] {
  return blogItems
    .filter(item => item.tags.includes(tag.toLowerCase()))
    .sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
}

/**
 * Search blog items
 */
export function searchBlogs(query: string): BlogItem[] {
  const lowerQuery = query.toLowerCase().trim()
  if (!lowerQuery) return getAllBlogs()
  
  return blogItems.filter(item => 
    item.title.toLowerCase().includes(lowerQuery) ||
    item.excerpt.toLowerCase().includes(lowerQuery) ||
    item.content.toLowerCase().includes(lowerQuery) ||
    item.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  ).sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

/**
 * Get related blog items
 */
export function getRelatedBlogs(currentBlog: BlogItem, limit: number = 3): BlogItem[] {
  const related = blogItems.filter(item => 
    item.id !== currentBlog.id &&
    item.tags.some(tag => currentBlog.tags.includes(tag))
  )
  
  return related
    .sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, limit)
}

/**
 * Get previous blog item
 */
export function getPreviousBlog(currentBlog: BlogItem): BlogItem | undefined {
  const sortedBlogs = getAllBlogs()
  const currentIndex = sortedBlogs.findIndex(item => item.id === currentBlog.id)
  
  if (currentIndex === -1 || currentIndex === sortedBlogs.length - 1) {
    return undefined
  }
  
  return sortedBlogs[currentIndex + 1]
}

/**
 * Get next blog item
 */
export function getNextBlog(currentBlog: BlogItem): BlogItem | undefined {
  const sortedBlogs = getAllBlogs()
  const currentIndex = sortedBlogs.findIndex(item => item.id === currentBlog.id)
  
  if (currentIndex === -1 || currentIndex === 0) {
    return undefined
  }
  
  return sortedBlogs[currentIndex - 1]
}

/**
 * Format date for display
 */
export function formatBlogDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("de-DE", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date)
}

