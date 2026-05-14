"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, Factory, Hotel, ShoppingBag, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function PortfolioPreviewSection() {
  const projects = [
    {
      title: "โรงงานอุตสาหกรรม - จังหวัดสมุทรปราการ",
      type: "โรงงาน",
      description: "ติดตั้งระบบดับเพลิงอัตโนมัติครบวงจร ระบบสปริงเกลอร์ และปั๊มดับเพลิง",
      image: "/industrial-factory-fire-sprinkler-system.jpg",
      icon: Factory,
      stats: "พื้นที่ 5,000 ตร.ม.",
    },
    {
      title: "อาคารสำนักงาน - กรุงเทพฯ",
      type: "อาคารสำนักงาน",
      description: "ติดตั้งระบบแจ้งเหตุเพลิงไหม้ ถังดับเพลิง และระบบ Hose Reel",
      image: "/modern-office-building-fire-safety.jpg",
      icon: Building2,
      stats: "20 ชั้น",
    },
    {
      title: "โรงแรม - จังหวัดภูเก็ต",
      type: "โรงแรม",
      description: "ติดตั้งระบบป้องกันอัคคีภัยครบวงจร รวมถึงอบรมพนักงาน",
      image: "/luxury-hotel-fire-safety-system.jpg",
      icon: Hotel,
      stats: "200 ห้อง",
    },
    {
      title: "ห้างสรรพสินค้า - กรุงเทพฯ",
      type: "ห้างสรรพสินค้า",
      description: "ระบบดับเพลิงอัตโนมัติและระบบแจ้งเหตุเพลิงไหม้แบบครบวงจร",
      image: "/shopping-mall-fire-alarm-system.jpg",
      icon: ShoppingBag,
      stats: "พื้นที่ 8,000 ตร.ม.",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            ผลงานของเรา <span className="text-primary">โครงการที่ประสบความสำเร็จ</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">ลูกค้ามากกว่า 800 รายไว้วางใจให้เราดูแลระบบป้องกันอัคคีภัย</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group overflow-hidden border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-background/90 text-foreground backdrop-blur-sm">
                      <project.icon className="h-3 w-3 mr-1" />
                      {project.type}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">{project.stats}</Badge>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" asChild>
            <Link href="/portfolio">
              ดูผลงานทั้งหมด
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
