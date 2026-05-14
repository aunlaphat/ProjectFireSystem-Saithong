"use client"

import { Card } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { motion } from "framer-motion"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "คุณสมชาย ใจดี",
      position: "ผู้จัดการโรงงาน ABC",
      content: "บริการดีมาก ทีมงานมืออาชีพ ติดตั้งเสร็จตรงเวลา และผ่านการตรวจสอบจากประกันภัยครั้งเดียว แนะนำเลยครับ",
      rating: 5,
    },
    {
      name: "คุณสุดา มั่นใจ",
      position: "เจ้าของโรงแรม XYZ",
      content: "ใช้บริการตรวจเช็คถังดับเพลิงประจำปีมา 5 ปีแล้ว บริการรวดเร็ว ราคาสมเหตุสมผล และออกใบรับรองครบถ้วน",
      rating: 5,
    },
    {
      name: "คุณวิชัย เจริญกิจ",
      position: "ผู้อำนวยการอาคาร DEF",
      content: "ให้คำแนะนำดี ออกแบบระบบตามความต้องการ ราคาไม่แพง งานติดตั้งเรียบร้อย ประทับใจมากครับ",
      rating: 5,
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
            ความคิดเห็นจาก <span className="text-primary">ลูกค้าของเรา</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">เสียงจากลูกค้าที่ไว้วางใจในคุณภาพการบริการของเรา</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <Quote className="h-8 w-8 text-primary/20" />
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-lg font-semibold text-primary">{testimonial.name.charAt(2)}</span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
