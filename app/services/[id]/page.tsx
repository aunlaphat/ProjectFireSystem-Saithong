import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServiceDetail } from "@/components/services/service-detail"
import { ScrollToTop } from "@/components/scroll-to-top"
import { StructuredData } from "@/components/structured-data"
import { breadcrumbSchema } from "@/lib/seo-data"
import { getServiceById, services } from "@/lib/services-data"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

export function generateStaticParams() {
  return services.map((service) => ({
    id: service.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const service = getServiceById(id)

  if (!service) {
    return {
      title: "ไม่พบบริการ",
    }
  }

  return {
    title: `${service.name} | Fire Safety Services`,
    description: service.description,
  }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const service = getServiceById(id)

  if (!service) {
    notFound()
  }

  const breadcrumbs = breadcrumbSchema([
    { name: "หน้าแรก", url: "https://firesafety.co.th" },
    { name: "บริการ", url: "https://firesafety.co.th/services" },
    { name: service.name, url: `https://firesafety.co.th/services/${id}` },
  ])

  return (
    <>
      <StructuredData data={breadcrumbs} />
      <Header />
      <main>
        <ServiceDetail service={service} />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
