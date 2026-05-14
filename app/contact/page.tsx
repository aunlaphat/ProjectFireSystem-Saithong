import type { Metadata } from "next"
import { Phone, Mail, MapPin, Clock, MessageCircle, Smartphone } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import { ContactForm } from "@/components/contact/contact-form"
import { QuoteRequestForm } from "@/components/contact/quote-request-form"
import { contactInfo, serviceAreas } from "@/lib/contact-data"

export const metadata: Metadata = {
  title: "ติดต่อเรา - รับคำปรึกษาและใบเสนอราคาฟรี",
  description:
    "ติดต่อสอบถามและขอใบเสนอราคาระบบดับเพลิง โทร 02-XXX-XXXX, LINE @firesystem บริการทั่วประเทศไทย",
  keywords:
    "ติดต่อระบบดับเพลิง, ขอใบเสนอราคาถังดับเพลิง, ปรึกษาระบบดับเพลิง, โทร, LINE",
}

const iconMap = {
  phone: Phone,
  smartphone: Smartphone,
  "message-circle": MessageCircle,
  mail: Mail,
  "map-pin": MapPin,
}

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-background text-foreground">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-background via-background to-muted/50 py-20 md:py-24">
          <div className="absolute inset-x-0 bottom-0 h-px bg-border/60" />
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <Badge className="mb-4 border-primary/20 bg-primary/10 text-primary hover:bg-primary/15">
                พร้อมให้บริการ
              </Badge>

              <h1 className="mb-6 text-4xl font-bold text-balance md:text-5xl lg:text-6xl">
                ติดต่อเรา
              </h1>

              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
                ทีมผู้เชี่ยวชาญพร้อมให้คำปรึกษาและใบเสนอราคาฟรี บริการรวดเร็ว ครบวงจร
                ทั่วประเทศ
              </p>
            </div>
          </div>
        </section>

        {/* Quick Contact CTA */}
        <section className="border-b border-border/60 bg-primary py-12 text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-4 text-center md:flex-row md:gap-8 md:text-left">
              <p className="text-lg font-semibold">ต้องการความช่วยเหลือด่วน?</p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90"
                >
                  <a href="tel:02-184-7811">
                    <Phone className="mr-2 h-5 w-5" />
                    โทร: 02-184-7811
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90"
                >
                  <a
                    href="https://line.me/R/ti/p/%40bbx5092g"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    LINE: @saithong_th
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Forms */}
        <section className="bg-background py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">ส่งข้อความหาเรา</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                เลือกได้ทั้งการสอบถามข้อมูลทั่วไป หรือส่งรายละเอียดเพื่อขอใบเสนอราคาที่เหมาะกับงานของคุณ
              </p>
            </div>

            <div className="mx-auto rounded-3xl border border-border/60 bg-card/40 p-6 md:p-8 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-2">
                <Card className="h-full border-border bg-card text-card-foreground shadow-sm">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-2xl">ติดต่อสอบถาม</CardTitle>
                    <p className="text-muted-foreground">
                      สอบถามข้อมูลทั่วไป หรือปรึกษาปัญหาด้านระบบดับเพลิง
                    </p>
                  </CardHeader>
                  <CardContent>
                    <ContactForm />
                  </CardContent>
                </Card>

                <Card className="h-full border-border bg-card text-card-foreground shadow-sm">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-2xl">ขอใบเสนอราคา</CardTitle>
                    <p className="text-muted-foreground">
                      ระบุความต้องการเพื่อรับใบเสนอราคาที่แม่นยำและรวดเร็ว
                    </p>
                  </CardHeader>
                  <CardContent>
                    <QuoteRequestForm />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="border-y border-border/60 bg-muted/50 py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">ช่องทางติดต่อ</h2>
              <p className="text-lg text-muted-foreground">
                ติดต่อเราได้หลายช่องทาง ทั้งโทรศัพท์ อีเมล LINE และที่อยู่สำนักงาน
              </p>
            </div>

            <div className="mx-auto mb-12 grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3">
              {contactInfo.map((info) => {
                const Icon = iconMap[info.icon as keyof typeof iconMap] || Phone

                return (
                  <Card
                    key={info.type + info.value}
                    className="h-full border-border bg-card text-card-foreground transition-shadow hover:shadow-lg"
                  >
                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-primary/10 p-3">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>

                        <div className="min-w-0">
                          <CardTitle className="text-lg">{info.label}</CardTitle>

                          {info.link ? (
                            <a
                              href={info.link}
                              className="mt-1 inline-block break-words text-sm text-primary hover:underline"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="mt-1 text-sm text-muted-foreground">{info.value}</p>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                )
              })}
            </div>

            {/* Business Hours */}
            <Card className="mx-auto max-w-3xl border-border bg-card text-card-foreground shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-primary" />
                  <CardTitle>เวลาทำการ</CardTitle>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
                    <span className="font-medium">จันทร์ - เสาร์</span>
                    <span className="text-muted-foreground">08:00 - 17:00 น.</span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="font-medium">อาทิตย์และวันหยุดนักขัตฤกษ์</span>
                    <span className="text-muted-foreground">ปิดทำการ</span>
                  </div>

                  <div className="mt-4 border-t border-border pt-4">
                    <p className="text-sm leading-6 text-muted-foreground">
                      <strong className="text-primary">บริการฉุกเฉิน 24 ชม. :</strong> กรุณาโทร
                      {" "}
                      098-395-2120
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Service Areas */}
        <section className="bg-background py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">พื้นที่ให้บริการ</h2>
              <p className="text-lg text-muted-foreground">
                ให้บริการติดตั้งและบำรุงรักษาระบบดับเพลิงทั่วประเทศไทย
              </p>
            </div>

            <div className="mx-auto rounded-3xl border border-border/60 bg-card/30 p-6 md:p-8 lg:p-10">
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {serviceAreas.map((area) => (
                  <Card
                    key={area.region}
                    className="h-full border-border bg-card text-card-foreground"
                  >
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <MapPin className="h-5 w-5 text-primary" />
                        {area.region}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {area.provinces.map((province) => (
                          <Badge
                            key={province}
                            variant="secondary"
                            className="bg-muted text-foreground hover:bg-muted"
                          >
                            {province}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-10 text-center">
                <p className="mb-4 text-muted-foreground">พื้นที่อื่น ๆ? เรายินดีให้คำปรึกษา</p>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-border bg-background hover:bg-muted"
                >
                  <a href="tel:02XXXXXXX">
                    <Phone className="mr-2 h-4 w-4" />
                    โทรสอบถาม
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="border-t border-border/60 bg-muted/50 py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">แผนที่สำนักงาน</h2>
              <p className="text-lg text-muted-foreground">
                สามารถเดินทางมายังสำนักงานของเราได้สะดวก พร้อมทีมงานให้คำแนะนำหน้างาน
              </p>
            </div>

            <div className="mx-auto max-w-5xl rounded-3xl border border-border/60 bg-card/40 p-6 md:p-8">
              <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
                <div className="aspect-video">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d15509.38141853464!2d100.4732416!3d13.636743999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x311d63ffe8eaaa9d%3A0xa0a39cdef1ebcb65!2z4Lia4Lij4Li04Lip4Lix4LiXIOC4quC4suC4ouC4l-C4reC4hyDguYDguK3guYfguJnguIjguLTguYDguJenguLXguKLguKPguLTguYjguIcg4LiI4Liz4LiB4Lix4LiUIDk1IDMwIFNvaSBLaGVoYSBSb20gS2xhbyA3OCwgUmF0IFBoYXR0aGFuYSwgU2FwaGFuIFN1bmcsIEJhbmdrb2sgMTAyNDA!3m2!1d13.773387099999999!2d100.7086686!5e0!3m2!1sen!2sth!4v1773077535048!5m2!1sen!2sth"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="แผนที่สำนักงาน"
                  />
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm leading-6 text-muted-foreground">
                  บริษัท สายทอง เอ็นจิเนียริ่ง จำกัด 95/30 ซอยเคหะร่มเกล้า 78 ถนนราษฎร์พัฒนา แขวงราษฎร์พัฒนา เขตสะพานสูง กรุงเทพมหานคร 10240
                </p>

                <Button asChild variant="link" className="mt-2 text-primary">
                  <a
                    href="https://maps.app.goo.gl/73UPFzKVQ9FQXfCM6"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    เปิดใน Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </>
  )
}