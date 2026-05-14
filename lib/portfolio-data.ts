// Portfolio data structure

export interface Portfolio {
  id: string
  title: string
  location: string
  category: string
  description: string
  fullDescription: string
  image: string
  images?: string[]
  completionDate: string
  area?: string
  services: string[]
  systems: string[]
  challenges?: string
  solution?: string
  results?: string[]
}

export const portfolioCategories = [
  { id: "all", name: "ทั้งหมด" },
  { id: "factory", name: "โรงงานอุตสาหกรรม" },
  { id: "office", name: "อาคารสำนักงาน" },
  { id: "hotel", name: "โรงแรม" },
  { id: "retail", name: "ห้างสรรพสินค้า" },
  { id: "hospital", name: "โรงพยาบาล" },
  { id: "school", name: "สถานศึกษา" },
]

export const portfolios: Portfolio[] = [
  {
    id: "factory-samutprakarn",
    title: "โรงงานผลิตชิ้นส่วนอิเล็กทรอนิกส์",
    location: "สมุทรปราการ",
    category: "factory",
    description: "ติดตั้งระบบดับเพลิงอัตโนมัติครบวงจร ระบบสปริงเกลอร์ และปั๊มดับเพลิง",
    fullDescription:
      "โครงการติดตั้งระบบป้องกันอัคคีภัยครบวงจรสำหรับโรงงานผลิตชิ้นส่วนอิเล็กทรอนิกส์ขนาดใหญ่ ครอบคลุมทั้งพื้นที่ผลิต คลังสินค้า และอาคารสำนักงาน",
    image: "/portfolio/factory-samutprakarn-1.jpg",
    images: [
      "/portfolio/factory-samutprakarn-1.jpg",
      "/portfolio/factory-samutprakarn-2.jpg",
      "/portfolio/factory-samutprakarn-3.jpg",
    ],
    completionDate: "2025-01",
    area: "5,000 ตร.ม.",
    services: ["ออกแบบระบบ", "ติดตั้ง", "ทดสอบ", "อบรมพนักงาน"],
    systems: [
      "ระบบสปริงเกลอร์อัตโนมัติ 500+ หัว",
      "ปั๊มดับเพลิง 750 GPM",
      "ระบบแจ้งเหตุเพลิงไหม้ 12 โซน",
      "ถังดับเพลิง CO2 และผงเคมี 80 ถัง",
      "ตู้ Hose Reel 15 ตู้",
    ],
    challenges: "โรงงานมีเครื่องจักรและสายไฟฟ้าจำนวนมาก ต้องออกแบบระบบที่ไม่กระทบต่อการผลิต และเหมาะกับความเสี่ยงสูง",
    solution: "ออกแบบระบบแบบ pre-action สำหรับโซนความเสี่ยงสูง และใช้ CO2 system สำหรับห้องไฟฟ้า พร้อมติดตั้งปั๊มสำรองเพื่อความมั่นใจ",
    results: [
      "ผ่านการตรวจสอบจากประกันภัยครั้งแรก",
      "ลดค่าประกันอัคคีภัยได้ 20%",
      "พนักงานทุกคนผ่านการอบรม",
      "ระบบพร้อมใช้งานภายใน 4 สัปดาห์",
    ],
  },
  {
    id: "office-bangkok",
    title: "อาคารสำนักงาน ABC Tower",
    location: "กรุงเทพมหานคร (สาทร)",
    category: "office",
    description: "ติดตั้งระบบแจ้งเหตุเพลิงไหม้ ถังดับเพลิง และระบบ Hose Reel",
    fullDescription: "โครงการติดตั้งระบบป้องกันอัคคีภัยสำหรับอาคารสำนักงานสมัยใหม่ 20 ชั้น ตามมาตรฐานอาคารสูง",
    image: "/portfolio/office-bangkok-1.jpg",
    images: ["/portfolio/office-bangkok-1.jpg", "/portfolio/office-bangkok-2.jpg"],
    completionDate: "2024-11",
    area: "20 ชั้น (พื้นที่รวม 15,000 ตร.ม.)",
    services: ["ออกแบบ", "ติดตั้ง", "ตรวจสอบ"],
    systems: [
      "ระบบแจ้งเหตุเพลิงไหม้ 20 โซน",
      "เซนเซอร์ควันและความร้อน 300+ จุด",
      "ถังดับเพลิงทุกชั้น 120 ถัง",
      "ตู้ Hose Reel 40 ตู้",
      "ระบบอพยพหนีไฟ",
    ],
    results: ["ผ่านการตรวจรับจากเจ้าหน้าที่ควบคุมอาคาร", "ได้รับใบอนุญาตใช้อาคารตามกำหนด", "ระบบทำงานได้ดีมาตลอด 1 ปี"],
  },
  {
    id: "hotel-phuket",
    title: "โรงแรม Luxury Resort & Spa",
    location: "ภูเก็ต",
    category: "hotel",
    description: "ติดตั้งระบบป้องกันอัคคีภัยครบวงจร รวมถึงอบรมพนักงาน",
    fullDescription: "โครงการติดตั้งระบบป้องกันอัคคีภัยแบบครบวงจรสำหรับรีสอร์ตหรู 200 ห้อง พร้อมสระว่ายน้ำและสปา",
    image: "/portfolio/hotel-phuket-1.jpg",
    completionDate: "2024-09",
    area: "200 ห้องพัก + พื้นที่ส่วนกลาง",
    services: ["ออกแบบ", "ติดตั้ง", "อบรมพนักงาน", "บำรุงรักษา"],
    systems: ["ระบบสปริงเกลอร์ทุกห้องพัก", "ระบบแจ้งเหตุ 15 โซน", "ถังดับเพลิง 150 ถัง", "ระบบดับเพลิงห้องครัว"],
    results: ["ผ่านการตรวจจากกรมป้องกันและบรรเทาสาธารณภัย", "พนักงาน 100 คนผ่านการอบรมดับเพลิง", "ผ่านมาตรฐานโรงแรม 5 ดาว"],
  },
  {
    id: "mall-bangkok",
    title: "ศูนย์การค้า Central Plaza",
    location: "กรุงเทพมหานคร",
    category: "retail",
    description: "ระบบดับเพลิงอัตโนมัติและระบบแจ้งเหตุเพลิงไหม้แบบครบวงจร",
    fullDescription: "โครงการติดตั้งระบบป้องกันอัคคีภัยสำหรับศูนย์การค้าขนาดใหญ่ 8 ชั้น มีโรงภาพยนตร์และศูนย์อาหาร",
    image: "/portfolio/mall-bangkok-1.jpg",
    completionDate: "2024-06",
    area: "8 ชั้น (80,000 ตร.ม.)",
    services: ["ออกแบบ", "ติดตั้ง", "ทดสอบ", "ตรวจสอบประจำปี"],
    systems: ["ระบบสปริงเกลอร์ 2,000+ หัว", "ระบบแจ้งเหตุ 30 โซน", "ปั๊มดับเพลิง 1,000 GPM", "ตู้ Hose Reel 60 ตู้"],
    results: ["ผ่านการตรวจรับอาคาร", "ระบบสามารถครอบคลุมทุกพื้นที่", "ดูแลบำรุงรักษาปีละ 2 ครั้ง"],
  },
]

export function getPortfolioById(id: string): Portfolio | undefined {
  return portfolios.find((portfolio) => portfolio.id === id)
}

export function getPortfoliosByCategory(category: string): Portfolio[] {
  if (category === "all") return portfolios
  return portfolios.filter((portfolio) => portfolio.category === category)
}
