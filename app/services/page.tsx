import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServicesOverview } from "@/components/services/services-overview"
import { ScrollToTop } from "@/components/scroll-to-top"
import { StructuredData } from "@/components/structured-data"
import { breadcrumbSchema } from "@/lib/seo-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "บริการของเรา | Fire Safety Services",
  description: "บริการครบวงจร ติดตั้งระบบดับเพลิง ตรวจเช็คถังดับเพลิงประจำปี บำรุงรักษาระบบ อบรมดับเพลิง โดยทีมมืออาชีพ",
}

export default function ServicesPage() {
  const breadcrumbs = breadcrumbSchema([
    { name: "หน้าแรก", url: "https://firesafety.co.th" },
    { name: "บริการ", url: "https://firesafety.co.th/services" },
  ])

  return (
    <>
      <StructuredData data={breadcrumbs} />
      <Header />
      <main>
        <ServicesOverview />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
