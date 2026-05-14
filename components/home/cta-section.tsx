"use client"

import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, FileText, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            พร้อมปกป้องธุรกิจของคุณ
            <br />
            จากอัคคีภัยแล้วหรือยัง?
          </h2>
          <p className="text-lg md:text-xl opacity-90 mb-10 text-pretty max-w-2xl mx-auto">
            ปรึกษาผู้เชี่ยวชาญของเราวันนี้ เพื่อรับคำแนะนำและใบเสนอราคาฟรี
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 text-lg h-14 px-8 min-w-[200px]"
              asChild
            >
              <Link href="/contact">
                <FileText className="mr-2 h-5 w-5" />
                ขอใบเสนอราคาฟรี
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg h-14 px-8 min-w-[200px] bg-transparent"
              asChild
            >
              <a href="tel:+66812345678">
                <Phone className="mr-2 h-5 w-5" />
                โทร 098-395-2120
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 justify-center items-center pt-8 border-t border-primary-foreground/20">
            <a
              href="https://line.me/R/ti/p/%40bbx5092g"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <span>หรือแชท LINE เพื่อสอบถามข้อมูล</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
