// Product data structure for fire safety equipment

export interface Product {
  id: string
  name: string
  nameEn?: string
  category: string
  description: string
  specifications: string[]
  standards: string[]
  sizes?: string[]
  image: string
  datasheet?: string
  certificate?: string
  applications: string[]
  features: string[]
}

export const productCategories = [
  {
    id: "fire-extinguishers",
    name: "ถังดับเพลิง",
    nameEn: "Fire Extinguishers",
    description: "ถังดับเพลิงทุกชนิด สำหรับดับไฟประเภทต่างๆ",
    icon: "🔥",
  },
  {
    id: "cabinets",
    name: "ตู้ดับเพลิง",
    nameEn: "Fire Cabinets",
    description: "ตู้เก็บอุปกรณ์ดับเพลิง ตู้ Hose Reel",
    icon: "🚪",
  },
  {
    id: "sprinklers",
    name: "ระบบสปริงเกลอร์",
    nameEn: "Sprinkler Systems",
    description: "หัวสปริงเกลอร์ ท่อ และอุปกรณ์ระบบอัตโนมัติ",
    icon: "💧",
  },
  {
    id: "fire-alarms",
    name: "ระบบแจ้งเหตุเพลิงไหม้",
    nameEn: "Fire Alarm Systems",
    description: "ตู้ควบคุม เซนเซอร์ควัน กระดิ่งเตือน",
    icon: "🔔",
  },
  {
    id: "fire-pumps",
    name: "ปั๊มดับเพลิง",
    nameEn: "Fire Pumps",
    description: "ปั๊มน้ำดับเพลิง Electric และ Diesel",
    icon: "⚙️",
  },
  {
    id: "accessories",
    name: "อุปกรณ์เสริม",
    nameEn: "Accessories",
    description: "สายดับเพลิง หัวฉีด ป้ายสัญลักษณ์",
    icon: "🔧",
  },
]

export const products: Product[] = [
  // Fire Extinguishers
  {
    id: "ext-powder-10",
    name: "ถังดับเพลิงผงเคมีแห้ง 10 ปอนด์",
    nameEn: "Dry Chemical Powder Fire Extinguisher 10 lbs",
    category: "fire-extinguishers",
    description: "ถังดับเพลิงผงเคมีแห้ง ขนาด 10 ปอนด์ เหมาะสำหรับดับไฟประเภท A, B, C ใช้งานง่าย ได้มาตรฐาน มอก.",
    specifications: [
      "ขนาด: 10 ปอนด์ (4.5 กก.)",
      "น้ำยา: Monoammonium Phosphate",
      "ความดัน: 250 PSI",
      "ระยะพ่น: 3-5 เมตร",
      "เวลาพ่น: 13-15 วินาที",
    ],
    standards: ["มอก. 332-2545", "NFPA 10"],
    sizes: ["5 ปอนด์", "10 ปอนด์", "15 ปอนด์", "20 ปอนด์"],
    image: "/products/powder-extinguisher-10lb.jpg",
    datasheet: "/datasheets/powder-10lb.pdf",
    certificate: "/certificates/powder-tis.pdf",
    applications: ["โรงงานอุตสาหกรรม", "อาคารสำนักงาน", "ร้านค้า", "โรงเรียน", "คอนโดมิเนียม"],
    features: [
      "ดับไฟได้หลายประเภท (A, B, C)",
      "ใช้งานง่าย สะดวกในการบำรุงรักษา",
      "ราคาประหยัด เหมาะกับงบจำกัด",
      "ผ่านมาตรฐาน มอก. และ NFPA",
    ],
  },
  {
    id: "ext-co2-5",
    name: "ถังดับเพลิง CO2 5 กก.",
    nameEn: "CO2 Fire Extinguisher 5 kg",
    category: "fire-extinguishers",
    description: "ถังดับเพลิง CO2 ขนาด 5 กิโลกรัม เหมาะสำหรับดับไฟไฟฟ้า และอุปกรณ์อิเล็กทรอนิกส์",
    specifications: [
      "ขนาด: 5 กิโลกรัม",
      "น้ำยา: Carbon Dioxide (CO2)",
      "ความดัน: 850 PSI",
      "ระยะพ่น: 1-2 เมตร",
      "เวลาพ่น: 8-10 วินาที",
    ],
    standards: ["มอก. 332-2545", "NFPA 10"],
    sizes: ["3 กก.", "5 กก.", "10 กก.", "15 กก."],
    image: "/products/co2-extinguisher-5kg.jpg",
    datasheet: "/datasheets/co2-5kg.pdf",
    certificate: "/certificates/co2-tis.pdf",
    applications: ["ห้องเครื่องคอมพิวเตอร์", "ห้องไฟฟ้า", "โรงงานอิเล็กทรอนิกส์", "ห้องปฏิบัติการ"],
    features: ["ไม่ทิ้งคราบ เหมาะกับอุปกรณ์อิเล็กทรอนิกส์", "ดับไฟไฟฟ้าได้อย่างปลอดภัย", "ไม่เป็นตัวนำไฟฟ้า", "ผ่านมาตรฐาน มอก."],
  },
  {
    id: "ext-foam-9",
    name: "ถังดับเพลิงโฟม 9 ลิตร",
    nameEn: "Foam Fire Extinguisher 9 Liters",
    category: "fire-extinguishers",
    description: "ถังดับเพลิงโฟม AFFF ขนาด 9 ลิตร เหมาะสำหรับดับไฟน้ำมันและเชื้อเพลิงของเหลว",
    specifications: [
      "ขนาด: 9 ลิตร",
      "น้ำยา: AFFF (Aqueous Film Forming Foam)",
      "ความดัน: 250 PSI",
      "ระยะพ่น: 6-8 เมตร",
      "เวลาพ่น: 60-70 วินาที",
    ],
    standards: ["มอก. 332-2545", "NFPA 10", "UL Listed"],
    sizes: ["6 ลิตร", "9 ลิตร", "45 ลิตร (แบบมีล้อ)"],
    image: "/products/foam-extinguisher-9l.jpg",
    datasheet: "/datasheets/foam-9l.pdf",
    applications: ["โรงงานน้ำมัน", "ปั๊มน้ำมัน", "อู่ซ่อมรถ", "โรงงานเคมี"],
    features: ["ดับไฟน้ำมันได้อย่างมีประสิทธิภาพ", "สร้างฟิล์มป้องกันไฟลุกซ้ำ", "เป็นมิตรกับสิ่งแวดล้อม", "ผ่านมาตรฐานสากล UL"],
  },
  // Cabinets
  {
    id: "cab-single",
    name: "ตู้ดับเพลิงบานเดี่ยว",
    nameEn: "Single Door Fire Cabinet",
    category: "cabinets",
    description: "ตู้เก็บถังดับเพลิงบานเดี่ยว เหล็กหนา ทาสีแดง มีหน้าต่างกระจก",
    specifications: ["ขนาด: 70x50x20 ซม.", "วัสดุ: เหล็กหนา 1.2 มม.", "สี: แดงสดใส พ่นสีอบ", "กระจก: แก้วใส หรือ อะคริลิค"],
    standards: ["มอก. 2825-2560"],
    sizes: ["ขนาดมาตรฐาน", "ขนาดใหญ่พิเศษ"],
    image: "/products/cabinet-single-door.jpg",
    applications: ["ติดตั้งในอาคารสำนักงาน", "ห้างสรรพสินค้า", "โรงแรม", "โรงพยาบาล"],
    features: ["โครงสร้างแข็งแรง ทนทาน", "มีหน้าต่างกระจกชัดเจน มองเห็นได้ง่าย", "ป้องกันฝุ่นและความชื้น", "ติดตั้งง่าย พร้อมอุปกรณ์ยึด"],
  },
  {
    id: "cab-hose-reel",
    name: "ตู้ Hose Reel ดับเพลิง",
    nameEn: "Fire Hose Reel Cabinet",
    category: "cabinets",
    description: "ตู้เก็บสายดับเพลิงแบบม้วน พร้อมระบบท่อน้ำและหัวฉีด",
    specifications: ["ขนาดสาย: 25 หรือ 30 เมตร", "เส้นผ่านศูนย์กลาง: 1.5 นิ้ว", "ความดัน: 7-10 bar", "วัสดุตู้: เหล็กหนา 1.5 มม."],
    standards: ["มอก. 2826-2560", "NFPA 14"],
    image: "/products/hose-reel-cabinet.jpg",
    datasheet: "/datasheets/hose-reel.pdf",
    applications: ["ติดตั้งตามอาคารสูง", "โรงงาน", "โกดังสินค้า"],
    features: [
      "สายดับเพลิงยาว เข้าถึงพื้นที่กว้าง",
      "ม้วนสายอัตโนมัติ สะดวกในการใช้งาน",
      "พร้อมหัวฉีดปรับระดับ",
      "ตู้กันสนิม ทนทานต่อสภาพแวดล้อม",
    ],
  },
  // Sprinklers
  {
    id: "spr-pendent",
    name: "หัวสปริงเกลอร์แบบห้อย (Pendent)",
    nameEn: "Pendent Sprinkler Head",
    category: "sprinklers",
    description: "หัวสปริงเกลอร์แบบห้อย ติดตั้งที่เพดาน ทำงานอัตโนมัติเมื่อตรวจจับความร้อน",
    specifications: ["ขนาด: 1/2 นิ้ว", "อุณหภูมิทำงาน: 68°C (สีแดง)", "ความดันทำงาน: 1-12 bar", "รัศมีการพ่น: 2.5-3 เมตร"],
    standards: ["UL Listed", "FM Approved", "มอก. 2824"],
    image: "/products/sprinkler-pendent.jpg",
    applications: ["อาคารสำนักงาน", "โรงแรม", "ห้างสรรพสินค้า", "โรงงาน"],
    features: ["ทำงานอัตโนมัติเมื่อมีไฟ", "ติดตั้งง่าย บำรุงรักษาไม่ยุ่งยาก", "ผ่านมาตรฐาน UL และ FM", "ทนทานต่อการกัดกร่อน"],
  },
  // Fire Alarms
  {
    id: "alarm-panel-8zone",
    name: "ตู้ควบคุม Fire Alarm 8 โซน",
    nameEn: "Fire Alarm Control Panel 8 Zones",
    category: "fire-alarms",
    description: "ตู้ควบคุมระบบแจ้งเหตุเพลิงไหม้ ควบคุมได้ 8 โซน พร้อมแบตเตอรีสำรอง",
    specifications: ["จำนวนโซน: 8 โซน", "แรงดันไฟ: 220V AC", "แบตเตอรีสำรอง: 12V 7Ah x2", "เอาท์พุท: Siren, Bell, Strobe"],
    standards: ["มอก. 2161", "EN54"],
    image: "/products/fire-alarm-panel-8zone.jpg",
    datasheet: "/datasheets/alarm-panel-8zone.pdf",
    applications: ["อาคารสำนักงานขนาดกลาง", "โรงแรม", "โรงพยาบาล"],
    features: ["ควบคุมได้ทีละหลายโซน", "มีแบตเตอรีสำรองเมื่อไฟดับ", "จอแสดงผลชัดเจน ใช้งานง่าย", "รองรับการขยายระบบในอนาคต"],
  },
  {
    id: "alarm-smoke-detector",
    name: "เซนเซอร์ตรวจจับควัน",
    nameEn: "Smoke Detector",
    category: "fire-alarms",
    description: "เซนเซอร์ตรวจจับควันแบบ Photoelectric ไวต่อควันหนาทึบ",
    specifications: [
      "ประเภท: Photoelectric",
      "แรงดัน: 12-24V DC",
      "กระแสไฟ: 50µA (standby)",
      "อุณหภูมิทำงาน: -10°C to 50°C",
    ],
    standards: ["UL Listed", "EN54-7", "มอก. 2161"],
    image: "/products/smoke-detector.jpg",
    applications: ["ห้องนอน", "ห้องโถง", "สำนักงาน", "โรงพยาบาล"],
    features: ["ไวต่อควัน ตรวจจับได้รวดเร็ว", "ประหยัดไฟ อายุการใช้งานยาวนาน", "ติดตั้งง่าย", "ผ่านมาตรฐาน UL"],
  },
  // Fire Pumps
  {
    id: "pump-electric-500",
    name: "ปั๊มดับเพลิงไฟฟ้า 500 GPM",
    nameEn: "Electric Fire Pump 500 GPM",
    category: "fire-pumps",
    description: "ปั๊มดับเพลิงไฟฟ้า อัตราการไหล 500 GPM เหมาะสำหรับอาคารขนาดกลาง",
    specifications: [
      "อัตราการไหล: 500 GPM (1,893 LPM)",
      "ความดัน: 100 PSI",
      "กำลังมอเตอร์: 75 HP",
      "แรงดันไฟ: 380V 3 Phase",
    ],
    standards: ["NFPA 20", "UL Listed", "FM Approved"],
    image: "/products/electric-fire-pump.jpg",
    datasheet: "/datasheets/pump-electric-500.pdf",
    applications: ["อาคารสำนักงาน 10-20 ชั้น", "โรงแรม", "ห้างสรรพสินค้า"],
    features: ["มอเตอร์ประสิทธิภาพสูง", "ควบคุมด้วยระบบอัตโนมัติ", "ผ่านมาตรฐาน NFPA 20", "บำรุงรักษาง่าย"],
  },
]

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((product) => product.category === categoryId)
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}
