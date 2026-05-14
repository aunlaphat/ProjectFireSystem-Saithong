"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Product } from "@/lib/products-data"
import { Phone, Download, FileText, Award, CheckCircle2, Package, Ruler, ShieldCheck } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [currentUrl, setCurrentUrl] = useState("")

  useEffect(() => {
    setCurrentUrl(window.location.href)
  }, [])
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">
            หน้าแรก
          </Link>
          {" / "}
          <Link href="/products" className="hover:text-primary">
            สินค้า
          </Link>
          {" / "}
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Product Image */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="relative aspect-square rounded-xl overflow-hidden bg-muted shadow-lg">
              <img
                src={product.image || "/placeholder.svg?height=600&width=600"}
                alt={product.name}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex flex-wrap gap-2 mb-4">
              {product.standards.map((standard) => (
                <Badge key={standard} className="bg-primary text-primary-foreground">
                  <Award className="h-3 w-3 mr-1" />
                  {standard}
                </Badge>
              ))}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-3">{product.name}</h1>
            {product.nameEn && <p className="text-lg text-muted-foreground mb-6">{product.nameEn}</p>}

            <p className="text-lg leading-relaxed mb-6">{product.description}</p>

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Ruler className="h-5 w-5 text-primary" />
                  ขนาดที่มีจำหน่าย
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <Badge key={size} variant="outline">
                      {size}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <Separator className="my-6" />

            {/* CTA Buttons */}
            <div className="space-y-3">
              <Button size="lg" className="w-full bg-primary hover:bg-primary/90" asChild>
                <a
                  href={`https://line.me/R/ti/p/%40bbx5092g?text=สอบถามสินค้า: ${product.name}${currentUrl ? `%0A${currentUrl}` : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
                  </svg>
                  สอบถามราคาและรายละเอียด
                </a>
              </Button>
              <Button size="lg" variant="outline" className="w-full bg-transparent" asChild>
                <a href="tel:+66812345678">
                  <Phone className="mr-2 h-5 w-5" />
                  โทร 098-395-2120
                </a>
              </Button>

              {/* Download buttons */}
              <div className="grid grid-cols-2 gap-3 pt-4">
                {product.datasheet && (
                  <Button variant="outline" className="bg-transparent" asChild>
                    <a href={product.datasheet} download>
                      <FileText className="mr-2 h-4 w-4" />
                      Datasheet
                    </a>
                  </Button>
                )}
                {product.certificate && (
                  <Button variant="outline" className="bg-transparent" asChild>
                    <a href={product.certificate} download>
                      <Download className="mr-2 h-4 w-4" />
                      ใบรับรอง
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="specifications" className="mb-12">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="specifications">คุณสมบัติ</TabsTrigger>
            <TabsTrigger value="features">จุดเด่น</TabsTrigger>
            <TabsTrigger value="applications">การใช้งาน</TabsTrigger>
          </TabsList>

          <TabsContent value="specifications" className="mt-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                คุณสมบัติทางเทคนิค
              </h3>
              <ul className="space-y-3">
                {product.specifications.map((spec, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </TabsContent>

          <TabsContent value="features" className="mt-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                จุดเด่นของสินค้า
              </h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </TabsContent>

          <TabsContent value="applications" className="mt-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                สถานที่เหมาะสำหรับใช้งาน
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.applications.map((application, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{application}</span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Standards Section */}
        <Card className="p-6 mb-12 bg-muted/30">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            มาตรฐานและการรับรอง
          </h3>
          <p className="text-muted-foreground mb-4">สินค้านี้ได้รับการรับรองจากองค์กรมาตรฐานชั้นนำ รับประกันคุณภาพและความปลอดภัย</p>
          <div className="flex flex-wrap gap-3">
            {product.standards.map((standard) => (
              <Badge key={standard} variant="outline" className="text-base py-2 px-4">
                <Award className="h-4 w-4 mr-2" />
                {standard}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Related Products CTA */}
        <div className="text-center">
          <Button size="lg" variant="outline" asChild>
            <Link href="/products">ดูสินค้าทั้งหมด</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
