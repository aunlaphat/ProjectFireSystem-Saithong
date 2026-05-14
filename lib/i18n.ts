export type Locale = "th" | "en"

export const locales: Locale[] = ["th", "en"]
export const defaultLocale: Locale = "th"

export interface Translation {
  // Navigation
  nav: {
    home: string
    products: string
    services: string
    portfolio: string
    standards: string
    blog: string
    about: string
    contact: string
  }
  // Common
  common: {
    readMore: string
    learnMore: string
    contactUs: string
    getQuote: string
    viewAll: string
    search: string
    filter: string
    category: string
    tags: string
    author: string
    publishedAt: string
    readTime: string
    shareArticle: string
    downloadPDF: string
    requestQuote: string
    callNow: string
    chatLine: string
  }
  // Home page
  home: {
    heroTitle: string
    heroSubtitle: string
    heroDescription: string
    featuresTitle: string
    productsTitle: string
    servicesTitle: string
    portfolioTitle: string
    testimonialsTitle: string
  }
  // Footer
  footer: {
    companyInfo: string
    quickLinks: string
    services: string
    contactInfo: string
    followUs: string
    copyright: string
    openingHours: string
  }
}

export const translations: Record<Locale, Translation> = {
  th: {
    nav: {
      home: "หน้าแรก",
      products: "สินค้า",
      services: "บริการ",
      portfolio: "ผลงาน",
      standards: "มาตรฐาน",
      blog: "บทความ",
      about: "เกี่ยวกับเรา",
      contact: "ติดต่อเรา",
    },
    common: {
      readMore: "อ่านเพิ่มเติม",
      learnMore: "เรียนรู้เพิ่มเติม",
      contactUs: "ติดต่อเรา",
      getQuote: "ขอใบเสนอราคา",
      viewAll: "ดูทั้งหมด",
      search: "ค้นหา",
      filter: "กรอง",
      category: "หมวดหมู่",
      tags: "แท็ก",
      author: "ผู้เขียน",
      publishedAt: "เผยแพร่เมื่อ",
      readTime: "เวลาอ่าน",
      shareArticle: "แชร์บทความ",
      downloadPDF: "ดาวน์โหลด PDF",
      requestQuote: "ขอใบเสนอราคา",
      callNow: "โทรเลย",
      chatLine: "แชท LINE",
    },
    home: {
      heroTitle: "ผู้เชี่ยวชาญระบบดับเพลิง",
      heroSubtitle: "ครบวงจร ได้มาตรฐาน",
      heroDescription: "จำหน่ายและติดตั้งระบบดับเพลิงทุกประเภท พร้อมบริการตรวจสอบและบำรุงรักษา ด้วยทีมงานมืออาชีพ",
      featuresTitle: "จุดเด่นของเรา",
      productsTitle: "หมวดหมู่สินค้า",
      servicesTitle: "บริการของเรา",
      portfolioTitle: "ผลงานของเรา",
      testimonialsTitle: "ความคิดเห็นลูกค้า",
    },
    footer: {
      companyInfo: "ข้อมูลบริษัท",
      quickLinks: "ลิงก์ด่วน",
      services: "บริการ",
      contactInfo: "ติดต่อเรา",
      followUs: "ติดตามเรา",
      copyright: "สงวนลิขสิทธิ์",
      openingHours: "เวลาทำการ: จันทร์-เสาร์ 8:00-17:00 น.",
    },
  },
  en: {
    nav: {
      home: "Home",
      products: "Products",
      services: "Services",
      portfolio: "Portfolio",
      standards: "Standards",
      blog: "Blog",
      about: "About",
      contact: "Contact",
    },
    common: {
      readMore: "Read More",
      learnMore: "Learn More",
      contactUs: "Contact Us",
      getQuote: "Get Quote",
      viewAll: "View All",
      search: "Search",
      filter: "Filter",
      category: "Category",
      tags: "Tags",
      author: "Author",
      publishedAt: "Published",
      readTime: "Read Time",
      shareArticle: "Share Article",
      downloadPDF: "Download PDF",
      requestQuote: "Request Quote",
      callNow: "Call Now",
      chatLine: "Chat LINE",
    },
    home: {
      heroTitle: "Fire Safety System Experts",
      heroSubtitle: "Complete Solutions, Certified Standards",
      heroDescription:
        "Sales and installation of all types of fire suppression systems with professional inspection and maintenance services",
      featuresTitle: "Our Features",
      productsTitle: "Product Categories",
      servicesTitle: "Our Services",
      portfolioTitle: "Our Portfolio",
      testimonialsTitle: "Client Testimonials",
    },
    footer: {
      companyInfo: "Company Info",
      quickLinks: "Quick Links",
      services: "Services",
      contactInfo: "Contact Us",
      followUs: "Follow Us",
      copyright: "All Rights Reserved",
      openingHours: "Opening Hours: Mon-Sat 8:00-17:00",
    },
  },
}

export function getTranslation(locale: Locale): Translation {
  return translations[locale] || translations[defaultLocale]
}
