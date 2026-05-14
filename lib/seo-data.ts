// SEO Data and Structured Data for Fire Safety Website

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Fire Safety Systems Thailand",
  description: "ผู้เชี่ยวชาญด้านระบบดับเพลิง จำหน่ายและติดตั้งอุปกรณ์ดับเพลิงทุกชนิด ได้มาตรฐาน มอก. NFPA",
  image: "/og-image.jpg",
  "@id": "https://firesafety.co.th",
  url: "https://firesafety.co.th",
  telephone: "+66812345678",
  email: "firecorner.thailand@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123/45 ถนนพระราม 9",
    addressLocality: "ห้วยขวาง",
    addressRegion: "กรุงเทพมหานคร",
    postalCode: "10310",
    addressCountry: "TH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.7563,
    longitude: 100.5018,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  priceRange: "฿฿",
  sameAs: [
    "https://www.facebook.com/kiddethailand/",
    "https://www.youtube.com/@saithongengineering5660",
    "https://line.me/R/ti/p/%40bbx5092g",
  ],
}

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
})

export const productSchema = (product: {
  name: string
  description: string
  image: string
  brand?: string
  offers?: {
    price?: string
    priceCurrency?: string
    availability?: string
  }
}) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description: product.description,
  image: product.image,
  brand: {
    "@type": "Brand",
    name: product.brand || "Fire Safety Systems",
  },
  offers: product.offers
    ? {
        "@type": "Offer",
        price: product.offers.price,
        priceCurrency: product.offers.priceCurrency || "THB",
        availability: product.offers.availability || "https://schema.org/InStock",
      }
    : undefined,
})

export const faqSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
})

export const articleSchema = (article: {
  title: string
  description: string
  image: string
  datePublished: string
  dateModified?: string
  author?: string
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.title,
  description: article.description,
  image: article.image,
  datePublished: article.datePublished,
  dateModified: article.dateModified || article.datePublished,
  author: {
    "@type": "Person",
    name: article.author || "Fire Safety Systems Team",
  },
  publisher: {
    "@type": "Organization",
    name: "Fire Safety Systems Thailand",
    logo: {
      "@type": "ImageObject",
      url: "/logo.png",
    },
  },
})
