import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCatalog } from "@/components/products/product-catalog"
import { ScrollToTop } from "@/components/scroll-to-top"
import { StructuredData } from "@/components/structured-data"
import { breadcrumbSchema } from "@/lib/seo-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "สินค้าและอุปกรณ์ดับเพลิง | Fire Safety Equipment",
  description: "สินค้าครบครัน ถังดับเพลิง ตู้ดับเพลิง ระบบสปริงเกลอร์ ระบบแจ้งเหตุเพลิงไหม้ ปั๊มดับเพลิง ได้มาตรฐาน มอก. NFPA UL FM",
}

export default function ProductsPage() {
  const breadcrumbs = breadcrumbSchema([
    { name: "หน้าแรก", url: "https://firesafety.co.th" },
    { name: "สินค้า", url: "https://firesafety.co.th/products" },
  ])

  return (
    <>
      <StructuredData data={breadcrumbs} />
      <Header />
      <main>
        <ProductCatalog />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
