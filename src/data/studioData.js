/**
 * STUDIO_DATA — Single source of truth for the entire preview site.
 *
 * 30-SECOND REBRAND / PHOTO SWAP GUIDE:
 * 1. Swap photos: Replace files in `public/images/` keeping the same filenames
 *    (`nail-1.jpg` to `nail-8.jpg`, `hero-linen.jpg`, `studio-sanctuary.jpg`,
 *    `story-1.jpg` to `story-4.jpg`).
 * 2. Rebrand to another studio (e.g., Rina Luxe Lounge):
 *    Update `brand`, `previewBanner`, `hero`, `experience`, `footer`, and
 *    `chatbot.assistantName` / `chatbot.openingMessage` below.
 *
 *    Example quick-swap values for Rina Luxe Lounge:
 *      wordmark: "RINA LUXE",
 *      wordmarkSubtext: "LOUNGE",
 *      name: "Rina Luxe Lounge",
 *      handle: "@rinaluxelounge",
 *      tagline: "You Look Good, You Feel Good. You Do Good.",
 *      previewBanner: "Interactive Website Preview Concept • Rina Luxe Lounge",
 *      hero.headline: "You Look Good. You Feel Good.",
 *      hero.subheadline: "You Do Good. Glass-gloss polygel, crisp French tips, and elevated nail artistry.",
 */

export const STUDIO_DATA = {
  brand: {
    name: "Shylendrah Beauty Studio",
    wordmark: "SHYLENDRAH",
    wordmarkSubtext: "BEAUTY STUDIO",
    handle: "@shylendrahbeautystudio",
    tagline: "Refined Nails. Peaceful Sanctuary.",
    currency: "R",
    startingPriceLabel: "Polygel & French • From R400",
    whatsappPlaceholder: "+27 82 412 8904",
    instagramUrl: "https://instagram.com/shylendrahbeautystudio",
  },

  previewBanner: {
    text: "Interactive Website Preview Concept • Shylendrah Beauty Studio",
    shortMobileText: "Interactive Preview • Shylendrah Beauty Studio",
  },

  nav: {
    links: [
      { label: "Lookbook", href: "#lookbook" },
      { label: "Price List", href: "#price-list" },
      { label: "The Studio", href: "#the-studio" },
      { label: "Client Love", href: "#client-love" },
    ],
    ctaLabel: "Book a Set",
  },

  hero: {
    eyebrow: "Private Nail Sanctuary",
    headline: "Refined Nails.",
    headlineSecondLine: "Peaceful Sanctuary.",
    subheadline:
      "Glass-gloss polygel, crisp French finishes, and unhurried natural-nail care in a calm studio space.",
    primaryCta: "Book Your Set",
    secondaryCta: "Explore the Lookbook",
    image: "/images/hero-linen.jpg",
    imageAlt:
      "Glass-gloss sheer blush almond nails resting against sunlit crisp white linen with a brushed gold band ring",
    badgeHandle: "@shylendrahbeautystudio",
    badgeMeta: "Polygel & French • From R400",
    trustPoints: [
      { label: "Starting From", value: "R 400.00" },
      { label: "Appointment Style", value: "1-on-1 Unhurried" },
      { label: "Signature Finish", value: "Glass-Gloss Polygel" },
    ],
  },

  services: [
    {
      id: "polygel-tips-plain",
      name: "Polygel Tips (Plain Polygel)",
      shortName: "Plain Polygel Tips",
      price: 400,
      priceFormatted: "R 400.00",
      duration: "Est. 60 min",
      description:
        "Natural, glass-gloss plain polygel overlay or tips with precision cuticle prep.",
      thumbnail: "/images/nail-6.jpg",
      thumbnailAlt: "Sheer blush rose plain polygel almond nails in natural daylight",
      category: "Polygel & Sheer",
      popular: false,
      vibeMatch: "Clean & Natural",
    },
    {
      id: "french-classic",
      name: "French",
      shortName: "Classic French",
      price: 450,
      priceFormatted: "R 450.00",
      duration: "Est. 75 min",
      description:
        "Timeless sheer-pink base with crisp, hand-painted classic or micro-French tips.",
      thumbnail: "/images/nail-8.jpg",
      thumbnailAlt: "Crisp hand-painted classic French manicure on sheer pink base",
      category: "French",
      popular: true,
      badge: "Most Popular",
      vibeMatch: "Classic French",
    },
    {
      id: "french-nails-polygel",
      name: "French Nails (Polygel)",
      shortName: "French Nails (Polygel)",
      price: 450,
      priceFormatted: "R 450.00",
      duration: "Est. 75 min",
      description:
        "Structured polygel set finished with a clean, ultra-glossy French tip.",
      thumbnail: "/images/nail-8.jpg",
      thumbnailAlt: "Structured polygel French tips with mirror gloss topcoat",
      category: "French",
      popular: false,
      vibeMatch: "Classic French",
    },
    {
      id: "polygel-signature",
      name: "Polygel (Signature Finish)",
      shortName: "Signature Polygel",
      price: 450,
      priceFormatted: "R 450.00",
      duration: "Est. 75 min",
      description:
        "Sculpted polygel set in your choice of sheer blush, milky nude, or bold gloss.",
      thumbnail: "/images/nail-1.jpg",
      thumbnailAlt: "Classic glossy cherry red almond polygel nails",
      category: "Bold Classics",
      popular: false,
      vibeMatch: "Bold or Nail Art",
    },
    {
      id: "polygel-nail-art",
      name: "Polygel with Nail Art",
      shortName: "Polygel + Nail Art",
      price: 450,
      priceFormatted: "R 450.00",
      duration: "Est. 90 min",
      description:
        "Custom polygel set elevated with delicate accent art, seasonal motifs, or glossy detail work.",
      thumbnail: "/images/nail-4.jpg",
      thumbnailAlt: "Custom red and jet black almond polygel nail art",
      category: "Nail Art",
      popular: false,
      vibeMatch: "Bold or Nail Art",
    },
  ],

  serviceMenu: {
    eyebrow: "Curated Price List",
    heading: "Transparent Care, Crafted to Last",
    subheading:
      "Every appointment includes dry precision cuticle care, structured apex balance, and our high-shine glass-gloss top seal.",
    footerNotePrefix: "Looking for a custom set? ",
    footerNoteAction: "Tap the studio concierge below to preview a custom quote.",
  },

  lookbook: {
    eyebrow: "Signature Grid",
    heading: "The Studio Lookbook",
    subheading:
      "Inspired by our Instagram journal—glass-gloss sets paired with quiet, faith-rooted affirmations. Tap any set to inspect pricing or reserve the look.",
    filters: ["All", "Polygel & Sheer", "French", "Bold Classics", "Nail Art"],
    nails: [
      {
        id: "nail-1",
        image: "/images/nail-1.jpg",
        title: "Classic Cherry Red Almond",
        subtitle: "Mirror-gloss crimson on tapered almond polygel",
        categories: ["Bold Classics"],
        serviceId: "polygel-signature",
        serviceName: "Polygel (Signature Finish)",
        priceFormatted: "R 450.00",
        duration: "Est. 75 min",
        finish: "High-Gloss Cherry Lacquer",
        popular: true,
      },
      {
        id: "nail-2",
        image: "/images/nail-2.jpg",
        title: "Baby Blue Squoval",
        subtitle: "Soft powder-sky sheen on clean short squoval",
        categories: ["Bold Classics", "Polygel & Sheer"],
        serviceId: "polygel-signature",
        serviceName: "Polygel (Signature Finish)",
        priceFormatted: "R 450.00",
        duration: "Est. 75 min",
        finish: "Soft Pastel Cream Gloss",
        popular: false,
      },
      {
        id: "nail-3",
        image: "/images/nail-3.jpg",
        title: "Glossy Jet Black Almond",
        subtitle: "Liquid-obsidian shine with crisp sculpted apex",
        categories: ["Bold Classics"],
        serviceId: "polygel-signature",
        serviceName: "Polygel (Signature Finish)",
        priceFormatted: "R 450.00",
        duration: "Est. 75 min",
        finish: "Obsidian Mirror Seal",
        popular: false,
      },
      {
        id: "nail-4",
        image: "/images/nail-4.jpg",
        title: "Custom Red & Black Nail Art",
        subtitle: "Hand-painted editorial accents on slender almond tips",
        categories: ["Nail Art", "Bold Classics"],
        serviceId: "polygel-nail-art",
        serviceName: "Polygel with Nail Art",
        priceFormatted: "R 450.00",
        duration: "Est. 90 min",
        finish: "Custom Hand-Painted Detail",
        popular: true,
      },
      {
        id: "nail-5",
        image: "/images/nail-5.jpg",
        title: "Warm Caramel Nude Almond",
        subtitle: "Toasted-latte neutral tailored to warm undertones",
        categories: ["Polygel & Sheer"],
        serviceId: "polygel-tips-plain",
        serviceName: "Polygel Tips (Plain Polygel)",
        priceFormatted: "R 400.00",
        duration: "Est. 60 min",
        finish: "Warm Nude Glass Gloss",
        popular: false,
      },
      {
        id: "nail-6",
        image: "/images/nail-6.jpg",
        title: "Sheer Blush Rose Almond",
        subtitle: "Clean-girl translucent rose over structured natural length",
        categories: ["Polygel & Sheer"],
        serviceId: "polygel-tips-plain",
        serviceName: "Polygel Tips (Plain Polygel)",
        priceFormatted: "R 400.00",
        duration: "Est. 60 min",
        finish: "Sheer Rose Milky Veil",
        popular: true,
      },
      {
        id: "nail-7",
        image: "/images/nail-7.jpg",
        title: "Dusty Mauve Short Square",
        subtitle: "Muted rosewood elegance with razor-neat square edges",
        categories: ["Polygel & Sheer", "Bold Classics"],
        serviceId: "polygel-signature",
        serviceName: "Polygel (Signature Finish)",
        priceFormatted: "R 450.00",
        duration: "Est. 75 min",
        finish: "Velvet Mauve High-Shine",
        popular: false,
      },
      {
        id: "nail-8",
        image: "/images/nail-8.jpg",
        title: "Crisp Polygel French Tips",
        subtitle: "Sheer petal base crowned with a fine luminous smile line",
        categories: ["French"],
        serviceId: "french-nails-polygel",
        serviceName: "French Nails (Polygel)",
        priceFormatted: "R 450.00",
        duration: "Est. 75 min",
        finish: "Micro-Crisp French Gloss",
        popular: true,
      },
    ],
    // 7 minimalist white quote tiles interleave perfectly with 8 nail tiles
    // to create a true 5x3 (15-tile) Instagram checkerboard grid!
    quotes: [
      {
        id: "quote-1",
        text: "Letting go of fear, doubt and limiting beliefs.",
        note: "Stillness",
      },
      {
        id: "quote-2",
        text: "Refusing to allow your past to control your future.",
        note: "Renewal",
      },
      {
        id: "quote-3",
        text: "Grace in every detail.",
        note: "Craft",
      },
      {
        id: "quote-4",
        text: "Unrushed beauty, rooted in peace.",
        note: "Sanctuary",
      },
      {
        id: "quote-5",
        text: "Replacing anxious thoughts with quiet trust.",
        note: "Peace",
      },
      {
        id: "quote-6",
        text: "Walk in stillness, wear your confidence softly.",
        note: "Presence",
      },
      {
        id: "quote-7",
        text: "Crafted with patience, finished in light.",
        note: "Devotion",
      },
    ],
  },

  experience: {
    eyebrow: "The Studio Experience",
    heading: "Linen & Light",
    lead: "We believe a nail appointment should feel like exhaling. No rushed conveyor-belt chairs, no harsh dust clouds—just warm natural sunlight, calm music, and meticulous one-on-one craftsmanship.",
    body: "Each set starts with gentle natural-nail assessment and clean Russian-inspired cuticle prep, followed by feather-light polygel architecture designed to grow out seamlessly for 3–4 weeks without lifting.",
    image: "/images/studio-sanctuary.jpg",
    imageAlt:
      "Sunlit minimalist nail sanctuary table with warm linen textures, champagne gold tray, and soft morning window shadows",
    caption: "Warm morning light • Private 1-on-1 studio appointments",
    pillars: [
      {
        title: "Meticulous Cuticle Prep",
        description:
          "Unhurried dry prep that leaves the nail plate spotless so polish hugs the cuticle line cleanly for weeks.",
      },
      {
        title: "Natural-Nail Longevity",
        description:
          "Lightweight, balanced polygel overlays that protect and strengthen your natural nail underneath.",
      },
      {
        title: "Unhurried, Peaceful Space",
        description:
          "Quiet, sunlit, faith-rooted hospitality—an hour of genuine rest paired with editorial-grade nails.",
      },
    ],
  },

  clientLove: {
    eyebrow: "Client Love",
    heading: "Worn in Sunlight",
    subheading:
      "Real-world radiance, captured in client stories—effortless hands against crisp linen, morning coffee, and everyday gold.",
    stories: [
      {
        id: "story-1",
        handle: "@tyralee.m",
        timeAgo: "22h",
        serviceTag: "Polygel Tips (Plain Polygel) • R 400.00",
        serviceId: "polygel-tips-plain",
        image: "/images/story-1.jpg",
        imageAlt:
          "@tyralee.m wearing sheer blush rose almond polygel nails over sunlit white bed linen with a gold band ring",
        quote:
          "Literally cannot stop staring at my hands in the morning sun. The sheer blush glass finish is unreal—and the studio feels like a deep breath.",
        clientName: "Tyra-Lee M.",
        verifiedLabel: "Reposted Story",
        featured: true,
      },
      {
        id: "story-2",
        handle: "@kirsten.vdm",
        timeAgo: "2d",
        serviceTag: "French Nails (Polygel) • R 450.00",
        serviceId: "french-nails-polygel",
        image: "/images/story-2.jpg",
        imageAlt:
          "Crisp micro-French polygel nails holding a ceramic cup in morning daylight",
        quote:
          "Three weeks in and not a single lift. Crispest micro-French smile line I have ever worn—worth every rand.",
        clientName: "Kirsten v.d.M.",
        verifiedLabel: "Client Story",
        featured: false,
      },
      {
        id: "story-3",
        handle: "@amara.k_",
        timeAgo: "4d",
        serviceTag: "Polygel (Signature Finish) • R 450.00",
        serviceId: "polygel-signature",
        image: "/images/story-3.jpg",
        imageAlt:
          "Glossy cherry red almond nails paired with cream knitwear and gold jewelry",
        quote:
          "That glossy cherry red almond set got compliments everywhere I went. Calm energy, spotless prep, zero rushing.",
        clientName: "Amara K.",
        verifiedLabel: "Client Story",
        featured: false,
      },
      {
        id: "story-4",
        handle: "@bianca.smit",
        timeAgo: "1w",
        serviceTag: "Polygel Tips (Plain Polygel) • R 400.00",
        serviceId: "polygel-tips-plain",
        image: "/images/story-4.jpg",
        imageAlt:
          "Warm caramel nude almond polygel nails against soft sunlit linen",
        quote:
          "My natural nails have never been healthier. The warm caramel nude matches everything in my wardrobe.",
        clientName: "Bianca S.",
        verifiedLabel: "Client Story",
        featured: false,
      },
    ],
  },

  booking: {
    previewBadge: "Preview Mode — No real booking was sent.",
    sampleSlots: [
      { id: "slot-1", label: "Thu • 10:00", day: "Thursday", time: "10:00", featured: true },
      { id: "slot-2", label: "Thu • 14:00", day: "Thursday", time: "14:00", featured: false },
      { id: "slot-3", label: "Fri • 13:30", day: "Friday", time: "13:30", featured: true },
      { id: "slot-4", label: "Fri • 16:00", day: "Friday", time: "16:00", featured: false },
      { id: "slot-5", label: "Sat • 09:00", day: "Saturday", time: "09:00", featured: true },
      { id: "slot-6", label: "Sat • 11:30", day: "Saturday", time: "11:30", featured: false },
    ],
  },

  footer: {
    locationLabel: "Private Studio Sanctuary",
    locationValue: "Cape Town • Exact address shared upon confirmation",
    hours: [
      { days: "Tue – Fri", time: "09:00 – 17:30" },
      { days: "Saturday", time: "08:30 – 14:30" },
      { days: "Sun – Mon", time: "Rest & Renewal" },
    ],
    demoDisclaimer: "Interactive Demo Preview — No Backend Connected",
  },

  chatbot: {
    assistantName: "Shylendrah Concierge",
    badgeText: "Interactive Preview",
    nudgeText: "Need help picking a set? ✨",
    disclaimer: "Simulated demo chat • Live booking assistant connects at launch.",
    openingMessage:
      "Welcome to Shylendrah Beauty Studio ✨ I'm your preview studio concierge. Looking for polygel, a crisp French, or custom art?",
    quickReplies: [
      { id: "prices", label: "💰 View exact prices" },
      { id: "choose", label: "💅 Help me choose a set" },
      { id: "slots", label: "📅 Check next open slots" },
      { id: "prep", label: "🤍 Prep & studio info" },
    ],
    vibeOptions: [
      {
        id: "vibe-clean",
        label: "Clean & Natural",
        recommendedServiceId: "polygel-tips-plain",
        reply:
          "For effortless clean-girl polish, I recommend our **Polygel Tips (Plain Polygel)** at **R 400.00** (Est. 60 min)—sheer blush or milky caramel glass-gloss with meticulous cuticle care.",
      },
      {
        id: "vibe-french",
        label: "Classic French",
        recommendedServiceId: "french-nails-polygel",
        reply:
          "Timeless choice 🤍 Our **French Nails (Polygel)** or hand-painted **French** are both **R 450.00** (Est. 75 min)—a petal-sheer base topped with a razor-crisp, ultra-glossy smile line.",
      },
      {
        id: "vibe-bold",
        label: "Bold or Nail Art",
        recommendedServiceId: "polygel-nail-art",
        reply:
          "Love a statement set ✨ Go for **Polygel with Nail Art** (Est. 90 min) or **Polygel (Signature Finish)** in glossy cherry red or jet black—both are **R 450.00**.",
      },
    ],
    featuredSlots: ["Thu • 10:00", "Fri • 13:30", "Sat • 09:00"],
    prepReply:
      "Here is how to arrive ready for your unhurried set:\n• Arrive with bare nails if possible (let us know beforehand if you need a gentle soak-off).\n• Skip heavy hand creams or cuticle oil 2 hours before your slot for maximum retention.\n• Sample studio hours: Tue–Fri 09:00–17:30, Sat 08:30–14:30 (1-on-1 sunlit private studio; exact location is shared once your live booking is confirmed).",
    fallbackReply:
      "I'm a preview concierge with curated answers right now—at launch, your live assistant will handle custom quotes and WhatsApp confirmations automatically. Try one of the quick options below:",
  },

  agencyBadge: {
    label: "Built by Paragon Tech",
    href: "https://paragon-tech.co.za",
  },
};
