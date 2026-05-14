export interface Standard {
  id: string
  name: string
  fullName: string
  description: string
  icon: string
  color: string
  certifications?: Certification[]
}

export interface Certification {
  id: string
  name: string
  issuer: string
  number?: string
  validUntil?: string
  documentUrl?: string
  imageUrl?: string
}

export interface Document {
  id: string
  title: string
  category: "catalog" | "datasheet" | "certificate" | "manual" | "checklist"
  description: string
  fileUrl: string
  fileSize: string
  downloadCount: number
  isGated?: boolean // Requires email for download
  thumbnail?: string
  relatedProducts?: string[]
}

export const standards: Standard[] = [
  {
    id: "tisi",
    name: "มอก.",
    fullName: "มาตรฐานผลิตภัณฑ์อุตสาหกรรม (มอก.)",
    description: "มาตรฐานที่กำหนดโดยสำนักงานมาตรฐานผลิตภัณฑ์อุตสาหกรรม เพื่อความปลอดภัยและคุณภาพของอุปกรณ์ดับเพลิงในประเทศไทย",
    icon: "🇹🇭",
    color: "text-blue-600",
    certifications: [
      {
        id: "tisi-1",
        name: "ถังดับเพลิงชนิดผงเคมีแห้ง",
        issuer: "สำนักงาน มอก.",
        number: "มอก. 332-2556",
        validUntil: "2027-12-31",
        documentUrl: "/documents/certificates/tisi-powder-cert.pdf",
      },
      {
        id: "tisi-2",
        name: "ถังดับเพลิงชนิดคาร์บอนไดออกไซด์",
        issuer: "สำนักงาน มอก.",
        number: "มอก. 386-2557",
        validUntil: "2027-12-31",
        documentUrl: "/documents/certificates/tisi-co2-cert.pdf",
      },
    ],
  },
  {
    id: "nfpa",
    name: "NFPA",
    fullName: "National Fire Protection Association",
    description: "มาตรฐานสากลด้านการป้องกันอัคคีภัยที่ได้รับการยอมรับทั่วโลก ครอบคลุมการออกแบบ ติดตั้ง และบำรุงรักษาระบบดับเพลิง",
    icon: "🔥",
    color: "text-red-600",
    certifications: [
      {
        id: "nfpa-1",
        name: "NFPA 10 - Portable Fire Extinguishers",
        issuer: "NFPA International",
        number: "NFPA 10:2022",
        documentUrl: "/documents/certificates/nfpa-10-compliance.pdf",
      },
      {
        id: "nfpa-2",
        name: "NFPA 25 - Water-Based Fire Protection Systems",
        issuer: "NFPA International",
        number: "NFPA 25:2023",
        documentUrl: "/documents/certificates/nfpa-25-compliance.pdf",
      },
    ],
  },
  {
    id: "ul",
    name: "UL",
    fullName: "Underwriters Laboratories",
    description: "องค์กรรับรองความปลอดภัยระดับโลก ผลิตภัณฑ์ที่ผ่านการรับรอง UL มีความน่าเชื่อถือสูงด้านความปลอดภัยและประสิทธิภาพ",
    icon: "✓",
    color: "text-green-600",
    certifications: [
      {
        id: "ul-1",
        name: "UL Listed Fire Extinguishers",
        issuer: "Underwriters Laboratories",
        number: "UL 711",
        documentUrl: "/documents/certificates/ul-listing.pdf",
      },
    ],
  },
  {
    id: "fm",
    name: "FM",
    fullName: "Factory Mutual Approved",
    description: "การรับรองจาก FM Global สำหรับอุปกรณ์ป้องกันอัคคีภัยที่ใช้ในอุตสาหกรรมและพาณิชยกรรม มั่นใจได้ในคุณภาพระดับสากล",
    icon: "⚙️",
    color: "text-slate-600",
  },
]

export const documents: Document[] = [
  // Catalogs
  {
    id: "catalog-main",
    title: "แค็ตตาล็อกผลิตภัณฑ์ฉบับสมบูรณ์ 2025",
    category: "catalog",
    description: "รวมสินค้าและบริการทั้งหมด พร้อมข้อมูลทางเทคนิคและราคา",
    fileUrl: "/documents/catalogs/full-catalog-2025.pdf",
    fileSize: "12.5 MB",
    downloadCount: 1247,
    thumbnail: "/documents/thumbnails/catalog-main.jpg",
  },
  {
    id: "catalog-extinguisher",
    title: "แค็ตตาล็อกถังดับเพลิง",
    category: "catalog",
    description: "ถังดับเพลิงทุกประเภท ขนาด และมาตรฐาน",
    fileUrl: "/documents/catalogs/extinguisher-catalog.pdf",
    fileSize: "3.2 MB",
    downloadCount: 892,
    thumbnail: "/documents/thumbnails/catalog-extinguisher.jpg",
    relatedProducts: ["powder-10lb", "co2-5kg", "foam-9l"],
  },

  // Datasheets
  {
    id: "datasheet-powder",
    title: "Datasheet - ถังดับเพลิงผงเคมีแห้ง",
    category: "datasheet",
    description: "ข้อมูลทางเทคนิคและคุณสมบัติของถังดับเพลิงผงเคมีแห้ง",
    fileUrl: "/documents/datasheets/powder-extinguisher-datasheet.pdf",
    fileSize: "850 KB",
    downloadCount: 654,
    relatedProducts: ["powder-10lb", "powder-20lb"],
  },
  {
    id: "datasheet-co2",
    title: "Datasheet - ถังดับเพลิงคาร์บอนไดออกไซด์",
    category: "datasheet",
    description: "ข้อมูลทางเทคนิคและคุณสมบัติของถังดับเพลิง CO2",
    fileUrl: "/documents/datasheets/co2-extinguisher-datasheet.pdf",
    fileSize: "720 KB",
    downloadCount: 521,
    relatedProducts: ["co2-5kg", "co2-10kg"],
  },

  // Certificates
  {
    id: "cert-tisi",
    title: "ใบรับรอง มอก. (รวม)",
    category: "certificate",
    description: "ใบรับรองมาตรฐาน มอก. สำหรับผลิตภัณฑ์ทั้งหมด",
    fileUrl: "/documents/certificates/tisi-certificates.pdf",
    fileSize: "1.8 MB",
    downloadCount: 423,
  },
  {
    id: "cert-nfpa",
    title: "ใบรับรอง NFPA Compliance",
    category: "certificate",
    description: "เอกสารยืนยันการปฏิบัติตามมาตรฐาน NFPA",
    fileUrl: "/documents/certificates/nfpa-compliance.pdf",
    fileSize: "980 KB",
    downloadCount: 312,
  },

  // Manuals
  {
    id: "manual-installation",
    title: "คู่มือการติดตั้งระบบดับเพลิง",
    category: "manual",
    description: "คำแนะนำในการติดตั้งระบบดับเพลิงอย่างถูกต้องและปลอดภัย",
    fileUrl: "/documents/manuals/installation-manual.pdf",
    fileSize: "5.4 MB",
    downloadCount: 768,
  },
  {
    id: "manual-maintenance",
    title: "คู่มือการบำรุงรักษาและตรวจสอบ",
    category: "manual",
    description: "วิธีการบำรุงรักษาอุปกรณ์ดับเพลิงให้พร้อมใช้งานเสมอ",
    fileUrl: "/documents/manuals/maintenance-manual.pdf",
    fileSize: "4.1 MB",
    downloadCount: 891,
  },

  // Checklists (Gated - requires email)
  {
    id: "checklist-annual",
    title: "เช็คลิสต์การตรวจสอบประจำปี (ฟรี)",
    category: "checklist",
    description: "แบบฟอร์มตรวจสอบอุปกรณ์ดับเพลิงตามกฎหมายกำหนด พร้อมคำแนะนำ",
    fileUrl: "/documents/checklists/annual-inspection-checklist.pdf",
    fileSize: "420 KB",
    downloadCount: 2103,
    isGated: true,
    thumbnail: "/documents/thumbnails/checklist-annual.jpg",
  },
  {
    id: "checklist-monthly",
    title: "เช็คลิสต์การตรวจสอบรายเดือน (ฟรี)",
    category: "checklist",
    description: "แบบฟอร์มตรวจสอบรายเดือนสำหรับผู้ดูแลอาคาร",
    fileUrl: "/documents/checklists/monthly-inspection-checklist.pdf",
    fileSize: "280 KB",
    downloadCount: 1876,
    isGated: true,
    thumbnail: "/documents/thumbnails/checklist-monthly.jpg",
  },
  {
    id: "checklist-compliance",
    title: "เช็คลิสต์ความพร้อมตามกฎหมาย (ฟรี)",
    category: "checklist",
    description: "ตรวจสอบความพร้อมของอาคารตามพรบ. ควบคุมอาคาร",
    fileUrl: "/documents/checklists/legal-compliance-checklist.pdf",
    fileSize: "520 KB",
    downloadCount: 1542,
    isGated: true,
    thumbnail: "/documents/thumbnails/checklist-compliance.jpg",
  },
]

export const faqs = [
  {
    id: "faq-1",
    category: "กฎหมาย",
    question: "อาคารประเภทใดบ้างที่ต้องติดตั้งระบบดับเพลิง?",
    answer:
      "ตามพระราชบัญญัติควบคุมอาคาร พ.ศ. 2522 และที่แก้ไขเพิ่มเติม กำหนดให้อาคารสูง (มากกว่า 23 เมตร), โรงแรม, โรงพยาบาล, โรงภาพยนตร์, ห้างสรรพสินค้า, โรงงาน และอาคารที่มีคนใช้งานมากกว่า 200 คน ต้องมีระบบดับเพลิงที่เหมาะสม",
  },
  {
    id: "faq-2",
    category: "กฎหมาย",
    question: "ต้องตรวจสอบถังดับเพลิงบ่อยแค่ไหน?",
    answer:
      "กฎหมายกำหนดให้ตรวจสอบถังดับเพลิงอย่างน้อยปีละ 1 ครั้ง โดยผู้ที่ได้รับอนุญาต และควรมีการตรวจสอบภายนอกรายเดือนโดยเจ้าของอาคาร ตามมาตรฐาน มอก. 332 และ NFPA 10",
  },
  {
    id: "faq-3",
    category: "กฎหมาย",
    question: "ถ้าไม่มีระบบดับเพลิงหรือไม่ตรวจตามกำหนดจะมีความผิดอย่างไร?",
    answer:
      "เจ้าของหรือผู้ครอบครองอาคารอาจถูกปรับไม่เกิน 20,000 บาท และหากเกิดอัคคีภัยที่ก่อให้เกิดความเสียหายต่อชีวิตหรือทรัพย์สินอาจมีความผิดทางอาญาเพิ่มเติม",
  },
  {
    id: "faq-4",
    category: "การตรวจสอบ",
    question: "การตรวจสอบประจำปีต้องตรวจอะไรบ้าง?",
    answer:
      "ตรวจสภาพภายนอก, ความดันในถัง, น้ำหนักสารเคมี, สายฉีด, หัวฉีด, ซีล, ป้ายฉลาก, และทดสอบการใช้งาน หากมีอายุครบ 5 ปี ต้องมีการ Hydrostatic Test และเติมสารเคมีใหม่",
  },
  {
    id: "faq-5",
    category: "การตรวจสอบ",
    question: "ต้องเก็บเอกสารการตรวจสอบไว้นานเท่าไหร่?",
    answer: "ควรเก็บบันทึกการตรวจสอบไว้อย่างน้อย 3 ปี เพื่อแสดงให้เจ้าหน้าที่ตรวจสอบ และเป็นหลักฐานในการดูแลรักษาที่ถูกต้อง",
  },
  {
    id: "faq-6",
    category: "มาตรฐาน",
    question: "ความแตกต่างระหว่าง มอก. และ NFPA คืออะไร?",
    answer:
      "มอก. เป็นมาตรฐานภายในประเทศไทย มุ่งเน้นคุณภาพผลิตภัณฑ์ ส่วน NFPA เป็นมาตรฐานสากล ครอบคลุมทั้งผลิตภัณฑ์และระบบการติดตั้ง-บำรุงรักษา ผลิตภัณฑ์ที่ดีควรได้รับรองทั้งสองมาตรฐาน",
  },
  {
    id: "faq-7",
    category: "มาตรฐาน",
    question: "UL และ FM Approved หมายความว่าอย่างไร?",
    answer:
      "UL (Underwriters Laboratories) และ FM Approved คือการรับรองจากองค์กรทดสอบอิสระที่มีชื่อเสียงระดับโลก ผลิตภัณฑ์ที่ผ่านการรับรองนี้มีความน่าเชื่อถือสูงและมักใช้ในโครงการขนาดใหญ่",
  },
  {
    id: "faq-8",
    category: "ทั่วไป",
    question: "ถังดับเพลิงมีอายุการใช้งานนานแค่ไหน?",
    answer:
      "ตัวถังมีอายุการใช้งานประมาณ 10-15 ปี ขึ้นอยู่กับการดูแลรักษา แต่สารเคมีภายในต้องเติมใหม่หรือเปลี่ยนถ่ายทุก 5 ปี และต้องตรวจสอบความดันประจำทุกปี",
  },
]
