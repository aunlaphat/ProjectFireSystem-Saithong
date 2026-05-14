import type { Metadata } from "next"
import Link from "next/link"
import { FileCheck, Download, CheckCircle2, AlertCircle } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

import { standards, documents, faqs } from "@/lib/standards-data"

export const metadata: Metadata = {
  title: "มาตรฐานและใบรับรอง - ระบบดับเพลิงที่ได้มาตรฐานสากล",
  description:
    "มาตรฐานและใบรับรองระบบดับเพลิง มอก., NFPA, UL, FM Approved พร้อมเอกสารดาวน์โหลด FAQ กฎหมาย และเช็คลิสต์ฟรี",
  keywords:
    "มาตรฐานถังดับเพลิง, มอก, NFPA, UL Listed, FM Approved, ใบรับรองดับเพลิง, กฎหมายดับเพลิง",
}

export default function StandardsPage() {
  const catalogDocs = documents.filter((d) => d.category === "catalog")
  const datasheetDocs = documents.filter((d) => d.category === "datasheet")
  const certificateDocs = documents.filter((d) => d.category === "certificate")
  const manualDocs = documents.filter((d) => d.category === "manual")
  const checklistDocs = documents.filter((d) => d.category === "checklist")

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background text-foreground">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-background via-background to-muted/50 py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <Badge className="mb-4 border-primary/20 bg-primary/10 text-primary hover:bg-primary/15">
                มาตรฐานและความน่าเชื่อถือ
              </Badge>

              <h1 className="mb-6 text-4xl font-bold text-balance md:text-5xl lg:text-6xl">
                ผลิตภัณฑ์ที่ได้มาตรฐานสากล
              </h1>

              <p className="mx-auto max-w-3xl text-lg text-muted-foreground text-pretty md:text-xl leading-relaxed">
                ผลิตภัณฑ์และบริการของเราได้รับการรับรองจากหน่วยงานมาตรฐานชั้นนำทั้งในและต่างประเทศ
                รับประกันคุณภาพและความปลอดภัยสูงสุด
              </p>
            </div>
          </div>
        </section>

        {/* Standards Overview */}
        <section className="bg-background py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">มาตรฐานที่เราปฏิบัติตาม</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                เราคัดเลือกผลิตภัณฑ์และระบบที่ผ่านเกณฑ์มาตรฐานสำคัญ เพื่อให้มั่นใจได้ทั้งด้านคุณภาพ
                ความปลอดภัย และความน่าเชื่อถือในการใช้งานจริง
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {standards.map((standard) => (
                <Card
                  key={standard.id}
                  className="h-full border-border bg-card text-card-foreground transition-shadow hover:shadow-lg"
                >
                  <CardHeader className="space-y-3">
                    <div className="text-4xl">{standard.icon}</div>
                    <CardTitle className={standard.color}>{standard.name}</CardTitle>
                    <CardDescription className="font-semibold text-muted-foreground">
                      {standard.fullName}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex h-full flex-col">
                    <p className="mb-4 text-sm leading-6 text-muted-foreground">{standard.description}</p>

                    {standard.certifications && standard.certifications.length > 0 && (
                      <div className="mt-auto space-y-2">
                        <p className="text-sm font-medium text-foreground">ใบรับรองของเรา:</p>
                        <ul className="space-y-1.5 text-sm">
                          {standard.certifications.slice(0, 2).map((cert) => (
                            <li key={cert.id} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                              <span className="text-muted-foreground">{cert.name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Documents Download Section */}
        <section className="border-y border-border/60 bg-muted/50 py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">ดาวน์โหลดเอกสาร</h2>
              <p className="text-lg text-muted-foreground">
                แค็ตตาล็อก, Datasheet, ใบรับรอง และคู่มือต่าง ๆ สำหรับใช้อ้างอิงและประกอบการตัดสินใจ
              </p>
            </div>

            <div className="mx-auto max-w-6xl">
              <Tabs defaultValue="catalog" className="w-full">
                <TabsList className="mb-8 grid h-auto w-full grid-cols-2 gap-2 bg-muted md:grid-cols-5">
                  <TabsTrigger value="catalog">แค็ตตาล็อก</TabsTrigger>
                  <TabsTrigger value="datasheet">Datasheet</TabsTrigger>
                  <TabsTrigger value="certificate">ใบรับรอง</TabsTrigger>
                  <TabsTrigger value="manual">คู่มือ</TabsTrigger>
                  <TabsTrigger value="checklist">เช็คลิสต์ฟรี</TabsTrigger>
                </TabsList>

                <TabsContent value="catalog" className="space-y-4">
                  {catalogDocs.map((doc) => (
                    <DocumentCard key={doc.id} document={doc} />
                  ))}
                </TabsContent>

                <TabsContent value="datasheet" className="space-y-4">
                  {datasheetDocs.map((doc) => (
                    <DocumentCard key={doc.id} document={doc} />
                  ))}
                </TabsContent>

                <TabsContent value="certificate" className="space-y-4">
                  {certificateDocs.map((doc) => (
                    <DocumentCard key={doc.id} document={doc} />
                  ))}
                </TabsContent>

                <TabsContent value="manual" className="space-y-4">
                  {manualDocs.map((doc) => (
                    <DocumentCard key={doc.id} document={doc} />
                  ))}
                </TabsContent>

                <TabsContent value="checklist" className="space-y-4">
                  <div className="mb-6 rounded-lg border border-border bg-card p-4 text-card-foreground">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">เช็คลิสต์สำหรับเก็บ Lead</p>
                        <p className="mt-1 text-sm text-muted-foreground leading-6">
                          เอกสารเหล่านี้จำเป็นต้องกรอกอีเมลก่อนดาวน์โหลด เพื่อรับข้อมูลและโปรโมชั่นในอนาคต
                        </p>
                      </div>
                    </div>
                  </div>

                  {checklistDocs.map((doc) => (
                    <DocumentCard key={doc.id} document={doc} />
                  ))}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-background py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-3xl font-bold md:text-4xl">คำถามที่พบบ่อย</h2>
                <p className="text-lg text-muted-foreground">
                  เกี่ยวกับกฎหมาย มาตรฐาน และการตรวจสอบประจำปี
                </p>
              </div>

              <Tabs defaultValue="กฎหมาย" className="w-full">
                <TabsList className="mb-8 grid h-auto w-full grid-cols-3 bg-muted">
                  <TabsTrigger value="กฎหมาย">กฎหมาย</TabsTrigger>
                  <TabsTrigger value="การตรวจสอบ">การตรวจสอบ</TabsTrigger>
                  <TabsTrigger value="มาตรฐาน">มาตรฐาน</TabsTrigger>
                </TabsList>

                {["กฎหมาย", "การตรวจสอบ", "มาตรฐาน"].map((category) => (
                  <TabsContent key={category} value={category}>
                    <Card className="border-border bg-card text-card-foreground shadow-sm">
                      <CardContent className="p-6">
                        <Accordion type="single" collapsible className="w-full">
                          {faqs
                            .filter((faq) => faq.category === category)
                            .map((faq) => (
                              <AccordionItem key={faq.id} value={faq.id} className="border-border">
                                <AccordionTrigger className="text-left text-base font-medium leading-6 hover:text-primary">
                                  {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-7">
                                  {faq.answer}
                                </AccordionContent>
                              </AccordionItem>
                            ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  </TabsContent>
                ))}
              </Tabs>

              <div className="mt-12 text-center">
                <p className="mb-4 text-muted-foreground">ยังมีคำถามอื่น ๆ ?</p>
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/contact">ติดต่อเราเพื่อสอบถามข้อมูล</Link>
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

function DocumentCard({ document }: { document: (typeof documents)[0] }) {
  return (
    <Card className="border-border bg-card text-card-foreground transition-shadow hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <FileCheck className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">{document.title}</h3>

              {document.isGated && (
                <Badge
                  variant="outline"
                  className="border-primary/20 bg-primary/10 text-primary"
                >
                  ต้องกรอกอีเมล
                </Badge>
              )}
            </div>

            <p className="mb-3 text-sm leading-6 text-muted-foreground">{document.description}</p>

            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground md:gap-4">
              <span>ขนาดไฟล์: {document.fileSize}</span>
              <span className="hidden md:inline">•</span>
              <span>ดาวน์โหลด: {document.downloadCount.toLocaleString()} ครั้ง</span>
            </div>
          </div>

          <Button
            asChild
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 md:w-auto"
          >
            <Link href={document.isGated ? `/documents/download/${document.id}` : document.fileUrl}>
              <Download className="mr-2 h-4 w-4" />
              ดาวน์โหลด
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}