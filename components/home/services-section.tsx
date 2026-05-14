"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Settings, ClipboardCheck, Wrench, Users, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function ServicesSection() {
  const services = [
    {
      icon: Settings,
      title: "ติดตั้งระบบดับเพลิง",
      description: "ออกแบบและติดตั้งระบบดับเพลิงครบวงจร ตั้งแต่อาคารขนาดเล็กจนถึงโรงงานอุตสาหกรรม",
      features: ["สำรวจหน้างานฟรี", "ออกแบบตามมาตรฐาน", "รับประกันงานติดตั้ง"],
      href: "/services/installation",
    },
    {
      icon: ClipboardCheck,
      title: "ตรวจเช็คถังดับเพลิง",
      description: "บริการตรวจสอบถังดับเพลิงประจำปี ออกใบรับรองตามกฎหมายและประกันภัย",
      features: ["ตรวจสอบตามมาตรฐาน", "ออกใบรับรอง", "เติมน้ำยาดับเพลิง"],
      href: "/services/inspection",
    },
    {
      icon: Wrench,
      title: "บำรุงรักษาระบบ",
      description: "บริการบำรุงรักษาระบบดับเพลิง ซ่อมแซม เปลี่ยนอะไหล่ ให้ระบบพร้อมใช้งานตลอดเวลา",
      features: ["ตรวจเช็คประจำปี", "ซ่อมแซมฉุกเฉิน", "เปลี่ยนอะไหล่แท้"],
      href: "/services/maintenance",
    },
    {
      icon: Users,
      title: "อบรมดับเพลิง",
      description: "จัดอบรมซ้อมดับเพลิงและอพยพหนีไฟ โดยวิทยากรผู้เชี่ยวชาญ",
      features: ["ทฤษฎีและปฏิบัติ", "ซ้อมดับเพลิงจริง", "ออกใบประกาศนียบัตร"],
      href: "/services/training",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            บริการของเรา <span className="text-primary">ครบวงจร</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            ดูแลทุกขั้นตอนตั้งแต่การออกแบบ ติดตั้ง ตรวจสอบ จนถึงการบำรุงรักษา
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group h-full p-6 border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col h-full">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-4">
                    <service.icon className="h-7 w-7" />
                  </div>

                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-muted-foreground mb-4 flex-grow">{service.description}</p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                    asChild
                  >
                    <Link href={service.href}>
                      ดูรายละเอียด
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
