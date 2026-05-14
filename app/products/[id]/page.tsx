import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductDetail } from "@/components/products/product-detail"
import { ScrollToTop } from "@/components/scroll-to-top"
import { StructuredData } from "@/components/structured-data"
import { breadcrumbSchema, productSchema } from "@/lib/seo-data"
import { getProductById, products } from "@/lib/products-data"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    return {
      title: "ไม่พบสินค้า",
    }
  }

  return {
    title: `${product.name} | Fire Safety Equipment`,
    description: product.description,
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  const breadcrumbs = breadcrumbSchema([
    { name: "หน้าแรก", url: "https://firesafety.co.th" },
    { name: "สินค้า", url: "https://firesafety.co.th/products" },
    { name: product.name, url: `https://firesafety.co.th/products/${id}` },
  ])

  const productStructuredData = productSchema({
    name: product.name,
    description: product.description,
    image: product.image,
    brand: "Fire Safety Systems",
  })

  return (
    <>
      <StructuredData data={breadcrumbs} />
      <StructuredData data={productStructuredData} />
      <Header />
      <main>
        <ProductDetail product={product} />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
