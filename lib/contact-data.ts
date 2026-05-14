export interface ContactInfo {
  type: "phone" | "line" | "email" | "address"
  label: string
  value: string
  link?: string
  icon: string
}

export const contactInfo: ContactInfo[] = [
  {
    type: "phone",
    label: "โทรศัพท์",
    value: "02-184-7811",
    link: "tel:02-184-7811",
    icon: "phone",
  },
  {
    type: "phone",
    label: "มือถือ",
    value: "098-395-2120",
    link: "tel:098-395-2120",
    icon: "smartphone",
  },
  {
    type: "line",
    label: "LINE Official",
    value: "@saithong_th",
    link: "https://line.me/R/ti/p/%40bbx5092g",
    icon: "message-circle",
  },
  {
    type: "email",
    label: "อีเมล",
    value: "firecorner.thailand@gmail.com",
    link: "mailto:firecorner.thailand@gmail.com",
    icon: "mail",
  },
  {
    type: "address",
    label: "ที่อยู่สำนักงาน",
    value: "95/30 ซอยเคหะร่มเกล้า 78 ถนนราษฎร์พัฒนา แขวงราษฎร์พัฒนา เขตสะพานสูง กรุงเทพมหานคร 10240",
    icon: "map-pin",
  },
]

export interface ServiceArea {
  region: string
  provinces: string[]
}

export const serviceAreas: ServiceArea[] = [
  {
    region: "กรุงเทพและปริมณฑล",
    provinces: ["กรุงเทพมหานคร", "นนทบุรี", "ปทุมธานี", "สมุทรปราการ", "สมุทรสาคร", "นครปฐม"],
  },
  {
    region: "ภาคกลาง",
    provinces: ["พระนครศรีอยุธยา", "ลพบุรี", "สระบุรี", "ชลบุรี", "ระยอง", "ฉะเชิงเทรา"],
  },
  {
    region: "ภาคเหนือ",
    provinces: ["เชียงใหม่", "เชียงราย", "ลำปาง", "พิษณุโลก"],
  },
  {
    region: "ภาคอีสาน",
    provinces: ["นครราชสีมา", "ขอนแก่น", "อุดรธานี", "อุบลราชธานี"],
  },
  {
    region: "ภาคใต้",
    provinces: ["ภูเก็ต", "สงขลา", "สุราษฎร์ธานี", "นครศรีธรรมราช"],
  },
]

export interface QuoteRequestType {
  id: string
  label: string
  description: string
}

export const quoteRequestTypes: QuoteRequestType[] = [
  {
    id: "new-installation",
    label: "ติดตั้งระบบใหม่",
    description: "ออกแบบและติดตั้งระบบดับเพลิงสำหรับอาคารใหม่",
  },
  {
    id: "replacement",
    label: "เปลี่ยนอุปกรณ์เดิม",
    description: "เปลี่ยนถังดับเพลิงหรืออุปกรณ์ที่หมดอายุ",
  },
  {
    id: "inspection",
    label: "ตรวจสอบประจำปี",
    description: "บริการตรวจสอบและบำรุงรักษาตามกฎหมาย",
  },
  {
    id: "repair",
    label: "ซ่อมบำรุง",
    description: "ซ่อมแซมระบบดับเพลิงที่มีปัญหา",
  },
  {
    id: "consultation",
    label: "ปรึกษาด้านระบบ",
    description: "รับคำปรึกษาและวางแผนระบบดับเพลิง",
  },
]
