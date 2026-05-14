"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function ProductCategoriesSection() {
  const categories = [
    {
      title: "ถังดับเพลิง",
      description: "ถังดับเพลิงทุกชนิด ผงเคมีแห้ง CO2 โฟม น้ำยาสะอาด",
      image: "/red-fire-extinguisher-equipment.jpg",
      href: "/products/fire-extinguishers",
      badge: "ขายดี",
    },
    {
      title: "ตู้ดับเพลิง",
      description: "ตู้เก็บถังดับเพลิง ตู้ Hose Reel ทุกขนาด",
      image: "/fire-cabinet-hose-reel-red.jpg",
      href: "/products/cabinets",
    },
    {
      title: "ระบบสปริงเกลอร์",
      description: "ระบบสปริงเกลอร์อัตโนมัติ หัวสปริงเกลอร์ ท่อและอุปกรณ์",
      image: "/sprinkler-system-ceiling-industrial.jpg",
      href: "/products/sprinklers",
    },
    {
      title: "ระบบแจ้งเหตุเพลิงไหม้",
      description: "Fire Alarm ตู้ควบคุม เซนเซอร์ควัน กระดิ่งแจ้งเตือน",
      image: "/fire-alarm-system-control-panel.jpg",
      href: "/products/fire-alarms",
      badge: "แนะนำ",
    },
    {
      title: "ปั๊มดับเพลิง",
      description: "ปั๊มน้ำดับเพลิง ปั๊มดูดน้ำดับเพลิง ทุกขนาด",
      image: "/fire-pump-industrial-equipment.jpg",
      href: "/products/fire-pumps",
    },
    {
      title: "อุปกรณ์เสริม",
      description: "สายดับเพลิง Nozzle ป้ายสัญลักษณ์ อุปกรณ์ติดตั้ง",
      image: "/fire-hose-nozzle-equipment.jpg",
      href: "/products/accessories",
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
            สินค้าและอุปกรณ์ <span className="text-primary">ระบบดับเพลิง</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            ครบครันทุกอุปกรณ์ที่จำเป็นสำหรับระบบป้องกันอัคคีภัย ได้มาตรฐานสากล
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group overflow-hidden border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                <Link href={category.href}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.title}
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                    />
                    {category.badge && (
                      <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                        {category.badge}
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{category.description}</p>
                    <div className="flex items-center text-primary font-medium">
                      ดูสินค้าทั้งหมด
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link href="/products">
              ดูสินค้าทั้งหมด
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
