import Link from "next/link"
import Image from "next/image"
import { Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const productCategories = [
    { name: "ถังดับเพลิง", href: "/products/fire-extinguishers" },
    { name: "ตู้ดับเพลิง", href: "/products/cabinets" },
    { name: "ระบบสปริงเกลอร์", href: "/products/sprinklers" },
    { name: "ระบบแจ้งเหตุเพลิงไหม้", href: "/products/fire-alarms" },
    { name: "ปั๊มดับเพลิง", href: "/products/fire-pumps" },
  ]

  const services = [
    { name: "ติดตั้งระบบดับเพลิง", href: "/services/installation" },
    { name: "ตรวจเช็คถังดับเพลิง", href: "/services/inspection" },
    { name: "บำรุงรักษาระบบ", href: "/services/maintenance" },
    { name: "อบรมดับเพลิง", href: "/services/training" },
  ]

  const resources = [
    { name: "มาตรฐาน มอก.", href: "/standards#tis" },
    { name: "มาตรฐาน NFPA", href: "/standards#nfpa" },
    { name: "เอกสารดาวน์โหลด", href: "/standards#downloads" },
    { name: "FAQ กฎหมาย", href: "/blog/faq" },
    { name: "เช็คลิสต์ตรวจสอบ", href: "/standards#checklist" },
  ]

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
             <div className="relative h-12 w-12 overflow-hidden rounded-md">
                <Image
                  src="/logo-company.jpg"
                  alt="SAITHONG ENGINEERING Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">SAITHONG ENGINEERING</span>
                <span className="text-xs">บริษัท สายทอง เอ็นจิเนียริ่ง จำกัด</span>
              </div>
            </Link>
            <p className="text-sm opacity-90 mb-4">
              ผู้เชี่ยวชาญด้านระบบดับเพลิง จำหน่ายและติดตั้งอุปกรณ์ดับเพลิงทุกชนิด ได้มาตรฐาน มอก. NFPA
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/kiddethailand/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.youtube.com/@saithongengineering5660"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="https://line.me/R/ti/p/%40bbx5092g"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
                </svg>
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-lg mb-4">สินค้า</h3>
            <ul className="space-y-2">
              {productCategories.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm opacity-90 hover:text-primary hover:opacity-100 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4">บริการ</h3>
            <ul className="space-y-2 mb-6">
              {services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm opacity-90 hover:text-primary hover:opacity-100 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-semibold text-lg mb-4">ข้อมูลมาตรฐาน</h3>
            <ul className="space-y-2">
              {resources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm opacity-90 hover:text-primary hover:opacity-100 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">ติดต่อเรา</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm opacity-90">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>บริษัท สายทอง เอ็นจิเนียริ่ง จำกัด 95/30 ซอยเคหะร่มเกล้า 78 ถนนราษฎร์พัฒนา แขวงราษฎร์พัฒนา เขตสะพานสูง กรุงเทพมหานคร 10240</span>
              </li>
              <li className="flex items-center gap-2 text-sm opacity-90">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+66812345678" className="hover:text-primary transition-colors">
                  098-395-2120
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm opacity-90">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:firecorner.thailand@gmail.com" className="hover:text-primary transition-colors">
                  firecorner.thailand@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-xs opacity-80 mb-2">เวลาทำการ:</p>
              <p className="text-sm opacity-90">จันทร์ - เสาร์</p>
              <p className="text-sm opacity-90">8:00 - 17:00 น.</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-secondary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-80">
            <p>&copy; 2026 Fire Safety Systems Thailand. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                นโยบายความเป็นส่วนตัว
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                ข้อกำหนดการใช้งาน
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
