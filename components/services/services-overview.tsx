"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { services } from "@/lib/services-data"
import { Settings, ClipboardCheck, Wrench, Users, ArrowRight, Clock, DollarSign } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const iconMap = {
  Settings: Settings,
  ClipboardCheck: ClipboardCheck,
  Wrench: Wrench,
  Users: Users,
}

export function ServicesOverview() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            บริการของเรา <span className="text-primary">ครบวงจร</span>
          </h1>
          <p className="text-lg text-muted-foreground text-pretty">
            ดูแลทุกขั้นตอนตั้งแต่การออกแบบ ติดตั้ง ตรวจสอบ จนถึงการบำรุงรักษา โดยทีมผู้เชี่ยวชาญที่มีประสบการณ์กว่า 15 ปี
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap]

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group h-full overflow-hidden border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={service.image || "/placeholder.svg?height=400&width=600"}
                      alt={service.name}
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="bg-primary text-primary-foreground mb-2">{service.nameEn}</Badge>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors flex items-center justify-center">
                          <IconComponent className="h-6 w-6" />
                        </div>
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                          {service.name}
                        </h3>
                        <p className="text-muted-foreground">{service.description}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      {service.duration && (
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>ระยะเวลา: {service.duration}</span>
                        </div>
                      )}
                      {service.pricing && (
                        <div className="flex items-center gap-2 text-sm">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span>{service.pricing}</span>
                        </div>
                      )}
                    </div>

                    <Button className="w-full bg-primary hover:bg-primary/90 group-hover:shadow-lg" asChild>
                      <Link href={`/services/${service.id}`}>
                        ดูรายละเอียด
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">ต้องการปรึกษาเกี่ยวกับบริการของเรา?</h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            ทีมผู้เชี่ยวชาญของเราพร้อมให้คำปรึกษาและเสนอแนะแนวทางที่เหมาะสมกับความต้องการของคุณ
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
              <Link href="/contact">ติดต่อเรา</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent" asChild>
              <a href="tel:+66812345678">โทร 098-395-2120</a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
