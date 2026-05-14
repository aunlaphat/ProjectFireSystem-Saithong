"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Award, Shield, FileCheck } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function StandardsSection() {
  const standards = [
    {
      name: "มอก. (มาตรฐานอุตสาหกรรม)",
      description: "ผลิตภัณฑ์ได้รับการรับรองตามมาตรฐานอุตสาหกรรมของประเทศไทย",
      icon: Shield,
    },
    {
      name: "NFPA (National Fire Protection Association)",
      description: "เป็นไปตามมาตรฐานสากลด้านการป้องกันอัคคีภัย",
      icon: Award,
    },
    {
      name: "UL / FM Approved",
      description: "อุปกรณ์คุณภาพสูงที่ผ่านการรับรองจากสถาบันชั้นนำระดับโลก",
      icon: CheckCircle2,
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 bg-primary hover:bg-primary text-primary-foreground">มาตรฐานและใบรับรอง</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              ผลิตภัณฑ์และบริการ
              <br />
              <span className="text-primary">ได้มาตรฐานสากล</span>
            </h2>
            <p className="text-lg opacity-90 mb-8 text-pretty">
              เราคัดสรรเฉพาะอุปกรณ์ที่ผ่านการรับรองจากองค์กรมาตรฐานชั้นนำ เพื่อความปลอดภัยสูงสุดและความน่าเชื่อถือในการใช้งาน
            </p>

            <div className="space-y-6 mb-8">
              {standards.map((standard, index) => (
                <motion.div
                  key={standard.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <standard.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{standard.name}</h3>
                    <p className="text-sm opacity-80">{standard.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/standards">ดูมาตรฐานทั้งหมด</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-secondary-foreground/20 hover:bg-secondary-foreground/10 bg-transparent"
                asChild
              >
                <Link href="/standards#downloads">
                  <FileCheck className="mr-2 h-5 w-5" />
                  ดาวน์โหลดเอกสาร
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right content - Certification badges */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-background rounded-xl p-8 shadow-lg flex flex-col items-center justify-center text-center">
                <Shield className="h-16 w-16 text-primary mb-4" />
                <h3 className="font-bold text-xl text-foreground mb-2">มอก.</h3>
                <p className="text-sm text-muted-foreground">มาตรฐานไทย</p>
              </div>
              <div className="bg-background rounded-xl p-8 shadow-lg flex flex-col items-center justify-center text-center mt-8">
                <Award className="h-16 w-16 text-primary mb-4" />
                <h3 className="font-bold text-xl text-foreground mb-2">NFPA</h3>
                <p className="text-sm text-muted-foreground">มาตรฐานสากล</p>
              </div>
              <div className="bg-background rounded-xl p-8 shadow-lg flex flex-col items-center justify-center text-center -mt-4">
                <CheckCircle2 className="h-16 w-16 text-primary mb-4" />
                <h3 className="font-bold text-xl text-foreground mb-2">UL</h3>
                <p className="text-sm text-muted-foreground">Underwriters Labs</p>
              </div>
              <div className="bg-background rounded-xl p-8 shadow-lg flex flex-col items-center justify-center text-center mt-4">
                <FileCheck className="h-16 w-16 text-primary mb-4" />
                <h3 className="font-bold text-xl text-foreground mb-2">FM</h3>
                <p className="text-sm text-muted-foreground">Factory Mutual</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
