import type React from "react"
import type { Metadata, Viewport } from "next"
import { Noto_Sans_Thai, Roboto } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
})

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
})

export const metadata: Metadata = {
  title: "สายทอง เอ็นจิเนียริ่ง | Saithong Engineering",
  description:
    "ผู้เชี่ยวชาญด้านระบบดับเพลิง จำหน่ายและติดตั้งถังดับเพลิง ระบบสปริงเกลอร์ ตู้ดับเพลิง ระบบแจ้งเหตุเพลิงไหม้ พร้อมบริการตรวจสอบและบำรุงรักษา ได้มาตรฐาน มอก. NFPA UL FM",
  keywords: [
    "ถังดับเพลิง",
    "ระบบดับเพลิง",
    "fire extinguisher",
    "ตู้ดับเพลิง",
    "สปริงเกลอร์",
    "fire alarm",
    "ระบบแจ้งเหตุเพลิงไหม้",
    "มอก",
    "NFPA",
    "UL",
    "FM",
    "ตรวจเช็คถังดับเพลิง",
  ],
  authors: [{ name: "Fire Safety Systems Thailand" }],
  creator: "Fire Safety Systems",
  publisher: "Fire Safety Systems",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "th_TH",
    alternateLocale: ["en_US"],
    siteName: "Fire Safety Systems Thailand",
    title: "สายทอง เอ็นจิเนียริ่ง | Saithong Engineering",
    description: "ผู้เชี่ยวชาญด้านระบบดับเพลิง จำหน่ายและติดตั้ง ได้มาตรฐาน มอก. NFPA",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      {
        url: "/logo-company-icon.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/logo-company-icon.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/logo-company-icon.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/logo-company-icon.png",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#2d2d2d" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="th" className={`${notoSansThai.variable} ${roboto.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            {children}
            <Analytics />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
