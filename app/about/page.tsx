import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { CheckCircle, Award, Users, Target, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา - Fire Safety Systems Thailand | ผู้เชี่ยวชาญระบบดับเพลิง",
  description: "ผู้นำด้านระบบดับเพลิงในประเทศไทย มีประสบการณ์กว่า 20 ปี ทีมงานมืออาชีพ ได้รับมาตรฐานสากล มอก. NFPA ให้บริการครบวงจร",
  openGraph: {
    title: "เกี่ยวกับเรา - Fire Safety Systems Thailand",
    description: "ผู้นำด้านระบบดับเพลิงในประเทศไทย มีประสบการณ์กว่า 20 ปี",
  },
}

export default function AboutPage() {
  const milestones = [
    { year: "2004", title: "ก่อตั้งบริษัท", description: "เริ่มต้นธุรกิจด้านระบบดับเพลิง" },
    { year: "2010", title: "รับรองมาตรฐาน", description: "ได้รับการรับรองมาตรฐาน มอก. และ NFPA" },
    { year: "2015", title: "ขยายสาขา", description: "เปิดสาขาครอบคลุมทั่วประเทศ" },
    { year: "2020", title: "ผู้นำตลาด", description: "กลายเป็นผู้นำด้านระบบดับเพลิงในประเทศไทย" },
  ]

  const values = [
    {
      icon: CheckCircle,
      title: "คุณภาพเป็นเลิศ",
      description: "มุ่งมั่นส่งมอบสินค้าและบริการที่มีคุณภาพสูงสุด ได้มาตรฐานสากล",
    },
    {
      icon: Award,
      title: "มาตรฐานระดับโลก",
      description: "ผลิตภัณฑ์และบริการทุกชิ้นผ่านการรับรองมาตรฐาน มอก. NFPA UL FM",
    },
    {
      icon: Users,
      title: "ทีมงานมืออาชีพ",
      description: "วิศวกรและช่างเทคนิคที่ผ่านการอบรมและมีประสบการณ์สูง",
    },
    {
      icon: Target,
      title: "ใส่ใจลูกค้า",
      description: "ให้ความสำคัญกับความปลอดภัยและความพึงพอใจของลูกค้าเป็นอันดับหนึ่ง",
    },
  ]

  const team = [
    {
      name: "ดร. สมชาย วงศ์วิศวกร",
      position: "ผู้อำนวยการ",
      description: "วิศวกรอาวุโส 25+ ปีประสบการณ์",
      image: "/team/ceo.jpg",
    },
    {
      name: "วิศวกร สมศรี ทองดี",
      position: "หัวหน้าวิศวกร",
      description: "ผู้เชี่ยวชาญด้านระบบสปริงเกลอร์",
      image: "/team/engineer.jpg",
    },
    {
      name: "คุณมานะ รักษ์ปลอดภัย",
      position: "ผู้จัดการฝ่ายขาย",
      description: "ที่ปรึกษาและให้คำแนะนำด้านระบบดับเพลิง",
      image: "/team/sales.jpg",
    },
    {
      name: "วิศวกร นิภา ซ่อมบำรุง",
      position: "หัวหน้าฝ่ายบริการ",
      description: "ผู้เชี่ยวชาญด้านการตรวจสอบและบำรุงรักษา",
      image: "/team/service.jpg",
    },
  ]

  const stats = [
    { value: "2,000+", label: "โครงการที่ทำสำเร็จ" },
    { value: "500+", label: "ลูกค้าองค์กร" },
    { value: "20+", label: "ปีประสบการณ์" },
    { value: "50+", label: "ทีมงานมืออาชีพ" },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-secondary via-background to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                ผู้นำด้านระบบดับเพลิง
                <span className="block text-primary mt-2">ในประเทศไทย</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty mb-8">
                ด้วยประสบการณ์กว่า 20 ปี เราคือผู้เชี่ยวชาญที่คุณไว้วางใจในการปกป้องชีวิตและทรัพย์สินจากอัคคีภัย ด้วยระบบดับเพลิงที่ได้มาตรฐานสากล
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/contact">ติดต่อเรา</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/portfolio">ดูผลงาน</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm md:text-base opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">เรื่องราวของเรา</h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-muted-foreground mb-4">
                    Fire Safety Systems Thailand ก่อตั้งขึ้นในปี 2547 ด้วยวิสัยทัศน์ในการเป็นผู้นำด้านระบบความปลอดภัยจากอัคคีภัยในประเทศไทย
                    เราเริ่มต้นจากทีมวิศวกรและช่างเทคนิคที่มีความเชี่ยวชาญสูง และมีประสบการณ์ในอุตสาหกรรมนี้มากว่า 15 ปี
                  </p>
                  <p className="text-muted-foreground mb-4">
                    ตลอดระยะเวลากว่า 20 ปีที่ผ่านมา เราได้พัฒนาและขยายธุรกิจอย่างต่อเนื่อง
                    จนกลายเป็นหนึ่งในผู้ให้บริการด้านระบบดับเพลิงที่ใหญ่ที่สุดในประเทศ ด้วยการให้บริการครบวงจร ตั้งแต่การให้คำปรึกษา ออกแบบ ติดตั้ง
                    จนถึงการบำรุงรักษา
                  </p>
                  <p className="text-muted-foreground">
                    เรามุ่งมั่นที่จะส่งมอบความปลอดภัยสูงสุดให้กับลูกค้าทุกท่าน ด้วยผลิตภัณฑ์และบริการที่ได้มาตรฐานสากล
                    และทีมงานมืออาชีพที่พร้อมให้บริการอยู่เสมอ
                  </p>
                </div>
              </div>
              <div className="relative h-[500px] rounded-xl overflow-hidden">
                <Image
                  src="/about/company-story.jpg"
                  alt="Fire Safety Company Story"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">ค่านิยมองค์กร</h2>
              <p className="text-muted-foreground">หลักการและค่านิยมที่เราใช้เป็นแนวทางในการดำเนินธุรกิจและให้บริการลูกค้า</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-background p-6 rounded-xl border border-border">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">เส้นทางความสำเร็จ</h2>
              <p className="text-muted-foreground">ก้าวสำคัญในการเติบโตและพัฒนาของเรา</p>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`relative flex items-center mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                  >
                    <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                      <div className="bg-background border border-border rounded-xl p-6">
                        <div className="text-primary font-bold text-xl mb-2">{milestone.year}</div>
                        <h3 className="font-semibold text-lg mb-2">{milestone.title}</h3>
                        <p className="text-sm text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-primary border-4 border-background hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">ทีมงานของเรา</h2>
              <p className="text-muted-foreground">ผู้เชี่ยวชาญและมืออาชีพที่พร้อมให้บริการและคำปรึกษาด้านระบบดับเพลิง</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div key={index} className="bg-background rounded-xl overflow-hidden border border-border">
                  <div className="relative h-64">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                    <div className="text-primary text-sm font-medium mb-2">{member.position}</div>
                    <p className="text-sm text-muted-foreground">{member.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center bg-primary text-primary-foreground rounded-2xl p-12">
              <TrendingUp className="h-12 w-12 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">พร้อมที่จะร่วมงานกับเรา?</h2>
              <p className="text-lg mb-8 opacity-90">ปรึกษาผู้เชี่ยวชาญของเราวันนี้ เพื่อความปลอดภัยสูงสุดสำหรับองค์กรของคุณ</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/contact">ติดต่อเรา</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                  asChild
                >
                  <Link href="/services">ดูบริการของเรา</Link>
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
