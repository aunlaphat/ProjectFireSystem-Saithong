"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Service } from "@/lib/services-data"
import { Phone, CheckCircle2, Clock, DollarSign, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

interface ServiceDetailProps {
  service: Service
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">
            หน้าแรก
          </Link>
          {" / "}
          <Link href="/services" className="hover:text-primary">
            บริการ
          </Link>
          {" / "}
          <span className="text-foreground">{service.name}</span>
        </nav>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="relative aspect-video lg:aspect-square rounded-xl overflow-hidden shadow-xl">
              <img
                src={service.image || "/placeholder.svg?height=600&width=600"}
                alt={service.name}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <Badge className="bg-primary text-primary-foreground w-fit mb-4">{service.nameEn}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.name}</h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{service.longDescription}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {service.duration && (
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">ระยะเวลา</p>
                    <p className="font-semibold">{service.duration}</p>
                  </div>
                </div>
              )}
              {service.pricing && (
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">ราคา</p>
                    <p className="font-semibold text-sm">{service.pricing}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/contact">ขอใบเสนอราคา</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent" asChild>
                <a href="tel:+66812345678">
                  <Phone className="mr-2 h-5 w-5" />
                  โทร 098-395-2120
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">จุดเด่นของบริการ</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {service.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">ขั้นตอนการให้บริการ</h2>
            <p className="text-muted-foreground">กระบวนการที่เป็นมาตรฐาน โปร่งใส มั่นใจได้ในทุกขั้นตอน</p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {service.process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </Card>
                {index < service.process.length - 1 && (
                  <div className="hidden md:block absolute top-1/4 -right-3 transform translate-x-1/2">
                    <ArrowRight className="h-6 w-6 text-muted-foreground" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Includes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Card className="p-8 bg-muted/30">
            <h2 className="text-2xl font-bold mb-6">สิ่งที่รวมอยู่ในบริการ</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {service.includes.map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-background">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* CTA */}
        <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">พร้อมเริ่มต้นแล้วหรือยัง?</h2>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">ติดต่อเราวันนี้เพื่อรับคำปรึกษาและใบเสนอราคาฟรี</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-background text-foreground hover:bg-background/90" asChild>
              <Link href="/contact">ขอใบเสนอราคาฟรี</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#06C755] bg-[#06C755] text-white hover:bg-[#06C755] hover:text-white"
              asChild
            >
              <a
                href={`https://line.me/R/ti/p/%40bbx5092g?text=สอบถามบริการ: ${service.name}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                แชท LINE
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
