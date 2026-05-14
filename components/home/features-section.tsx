"use client"

import { Shield, Clock, Wrench, GraduationCap, FileCheck, Headphones } from "lucide-react"
import { motion } from "framer-motion"

export function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "มาตรฐานสากล",
      description: "อุปกรณ์ทุกชิ้นผ่านมาตรฐาน มอก., NFPA, UL และ FM",
    },
    {
      icon: Clock,
      title: "ติดตั้งรวดเร็ว",
      description: "ทีมช่างมืออาชีพพร้อมให้บริการ ติดตั้งได้ภายใน 1-3 วัน",
    },
    {
      icon: Wrench,
      title: "บำรุงรักษา",
      description: "บริการตรวจเช็คและบำรุงรักษาระบบประจำปี",
    },
    {
      icon: GraduationCap,
      title: "อบรมดับเพลิง",
      description: "จัดอบรมซ้อมดับเพลิงและอพยพหนีไฟตามมาตรฐาน",
    },
    {
      icon: FileCheck,
      title: "ออกใบรับรอง",
      description: "ออกใบรับรองการตรวจสอบตามกฎหมายและประกันภัย",
    },
    {
      icon: Headphones,
      title: "ให้คำปรึกษา",
      description: "ให้คำแนะนำและออกแบบระบบตามความต้องการ",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              ทำไมต้องเลือก <span className="text-primary">SAITHONG ?</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              เราคือผู้เชี่ยวชาญด้านระบบป้องกันอัคคีภัยที่ครบวงจรและเชื่อถือได้
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative bg-card rounded-xl p-6 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                <div className="mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <feature.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
