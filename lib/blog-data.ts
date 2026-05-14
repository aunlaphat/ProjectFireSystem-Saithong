export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  author: string
  publishedAt: string
  updatedAt?: string
  image: string
  tags: string[]
  readTime: string
  featured?: boolean
}

export const blogCategories = [
  { id: "knowledge", name: "ความรู้ทั่วไป", slug: "knowledge" },
  { id: "standards", name: "มาตรฐานและกฎหมาย", slug: "standards" },
  { id: "maintenance", name: "การบำรุงรักษา", slug: "maintenance" },
  { id: "case-study", name: "กรณีศึกษา", slug: "case-study" },
  { id: "news", name: "ข่าวสาร", slug: "news" },
]

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "เลือกถังดับเพลิงอย่างไรให้เหมาะกับพื้นที่ใช้งาน",
    slug: "how-to-choose-fire-extinguisher",
    excerpt: "คู่มือฉบับสมบูรณ์ในการเลือกถังดับเพลิงที่เหมาะสมกับแต่ละประเภทของพื้นที่ ไม่ว่าจะเป็นอาคารสำนักงาน โรงงาน หรือบ้านพักอาศัย",
    content: "",
    category: "knowledge",
    author: "วิศวกร สมศรี ทองดี",
    publishedAt: "2024-01-15",
    image: "/blog/choose-extinguisher.jpg",
    tags: ["ถังดับเพลิง", "คู่มือ", "ความปลอดภัย"],
    readTime: "5 นาที",
    featured: true,
  },
  {
    id: "2",
    title: "กฎหมายและข้อบังคับเกี่ยวกับระบบดับเพลิงในอาคาร",
    slug: "fire-safety-regulations-thailand",
    excerpt: "รวมกฎหมายและข้อบังคับที่เกี่ยวข้องกับระบบดับเพลิงในประเทศไทย ตามพระราชบัญญัติควบคุมอาคาร และมาตรฐาน มอก.",
    content: "",
    category: "standards",
    author: "ดร. สมชาย วงศ์วิศวกร",
    publishedAt: "2024-01-10",
    image: "/blog/regulations.jpg",
    tags: ["กฎหมาย", "มาตรฐาน", "มอก"],
    readTime: "8 นาที",
    featured: true,
  },
  {
    id: "3",
    title: "วิธีตรวจสอบและบำรุงรักษาถังดับเพลิงด้วยตนเอง",
    slug: "fire-extinguisher-maintenance-guide",
    excerpt: "เทคนิคและขั้นตอนการตรวจสอบถังดับเพลิงเบื้องต้นที่ผู้ใช้งานสามารถทำได้เองประจำเดือน เพื่อความพร้อมใช้งานสูงสุด",
    content: "",
    category: "maintenance",
    author: "วิศวกร นิภา ซ่อมบำรุง",
    publishedAt: "2024-01-05",
    image: "/blog/maintenance-guide.jpg",
    tags: ["บำรุงรักษา", "ตรวจสอบ", "DIY"],
    readTime: "6 นาที",
    featured: false,
  },
  {
    id: "4",
    title: "ระบบสปริงเกลอร์: ทำงานอย่างไรและสำคัญแค่ไหน",
    slug: "sprinkler-system-explained",
    excerpt: "ทำความเข้าใจระบบสปริงเกลอร์ตั้งแต่หลักการทำงาน ประเภทของหัวสปริงเกลอร์ จนถึงการออกแบบและติดตั้งที่ถูกต้อง",
    content: "",
    category: "knowledge",
    author: "วิศวกร สมศรี ทองดี",
    publishedAt: "2023-12-28",
    image: "/blog/sprinkler-system.jpg",
    tags: ["สปริงเกลอร์", "ระบบดับเพลิง", "ความรู้"],
    readTime: "7 นาที",
    featured: true,
  },
  {
    id: "5",
    title: "กรณีศึกษา: ระบบดับเพลิงในโรงงานอุตสาหกรรม",
    slug: "case-study-factory-fire-system",
    excerpt: "ตัวอย่างการออกแบบและติดตั้งระบบดับเพลิงในโรงงานผลิตชิ้นส่วนอิเล็กทรอนิกส์ขนาดใหญ่ พร้อมรายละเอียดการแก้ไขปัญหาต่างๆ",
    content: "",
    category: "case-study",
    author: "ดร. สมชาย วงศ์วิศวกร",
    publishedAt: "2023-12-20",
    image: "/blog/case-study-factory.jpg",
    tags: ["กรณีศึกษา", "โรงงาน", "อุตสาหกรรม"],
    readTime: "10 นาที",
    featured: false,
  },
  {
    id: "6",
    title: "มาตรฐาน NFPA คืออะไร? และสำคัญอย่างไร",
    slug: "what-is-nfpa-standard",
    excerpt: "ทำความรู้จักกับมาตรฐาน NFPA (National Fire Protection Association) ที่เป็นมาตรฐานสากลด้านการป้องกันอัคคีภัย",
    content: "",
    category: "standards",
    author: "วิศวกร สมศรี ทองดี",
    publishedAt: "2023-12-15",
    image: "/blog/nfpa-standard.jpg",
    tags: ["NFPA", "มาตรฐาน", "ความรู้"],
    readTime: "6 นาที",
    featured: false,
  },
  {
    id: "7",
    title: "ข่าว: การปรับปรุงกฎหมายระบบดับเพลิงปี 2024",
    slug: "fire-safety-law-update-2024",
    excerpt: "สรุปการปรับปรุงกฎหมายและข้อบังคับเกี่ยวกับระบบดับเพลิงในอาคารที่มีผลบังคับใช้ในปี 2024",
    content: "",
    category: "news",
    author: "ดร. สมชาย วงศ์วิศวกร",
    publishedAt: "2023-12-10",
    image: "/blog/law-update-2024.jpg",
    tags: ["ข่าวสาร", "กฎหมาย", "2024"],
    readTime: "5 นาที",
    featured: false,
  },
  {
    id: "8",
    title: "เช็คลิสต์การตรวจสอบระบบดับเพลิงประจำปี",
    slug: "annual-fire-system-inspection-checklist",
    excerpt: "รายการตรวจสอบครบถ้วนสำหรับการตรวจสอบระบบดับเพลิงประจำปี ตามข้อกำหนดของกฎหมายและมาตรฐาน",
    content: "",
    category: "maintenance",
    author: "วิศวกร นิภา ซ่อมบำรุง",
    publishedAt: "2023-12-05",
    image: "/blog/annual-checklist.jpg",
    tags: ["ตรวจสอบ", "checklist", "ประจำปี"],
    readTime: "7 นาที",
    featured: false,
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((post) => post.category === category)
}

export function getFeaturedBlogPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured)
}
