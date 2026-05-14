import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PortfolioGallery } from "@/components/portfolio/portfolio-gallery"
import { ScrollToTop } from "@/components/scroll-to-top"
import { StructuredData } from "@/components/structured-data"
import { breadcrumbSchema } from "@/lib/seo-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "ผลงานของเรา | Fire Safety Portfolio",
  description: "ผลงานโครงการติดตั้งระบบดับเพลิงมากกว่า 1,500 โครงการ ทั้งโรงงาน อาคารสำนักงาน โรงแรม และห้างสรรพสินค้า",
}

export default function PortfolioPage() {
  const breadcrumbs = breadcrumbSchema([
    { name: "หน้าแรก", url: "https://firesafety.co.th" },
    { name: "ผลงาน", url: "https://firesafety.co.th/portfolio" },
  ])

  return (
    <>
      <StructuredData data={breadcrumbs} />
      <Header />
      <main>
        <PortfolioGallery />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
