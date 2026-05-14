# Fire Safety System Website

เว็บไซต์ระบบดับเพลิงแบบครบวงจร สำหรับบริษัทจำหน่ายและติดตั้งอุปกรณ์ดับเพลิง

## Features

### หน้าเว็บไซต์หลัก
- **หน้าแรก** - Hero section, คุณสมบัติเด่น, หมวดหมู่สินค้า, บริการ, มาตรฐาน
- **สินค้า** `/products` - Catalog พร้อมระบบค้นหาและกรอง, รายละเอียดสินค้า
- **บริการ** `/services` - รายการบริการทั้งหมดและรายละเอียดแต่ละบริการ
- **ผลงาน** `/portfolio` - แกลเลอรี่โครงการพร้อมระบบกรอง
- **มาตรฐาน** `/standards` - มอก., NFPA, UL, FM พร้อม FAQ และดาวน์โหลดเอกสาร
- **บทความ** `/blog` - ระบบบล็อกพร้อมหมวดหมู่และการค้นหา
- **เกี่ยวกับเรา** `/about` - ข้อมูลบริษัท, ทีมงาน, ค่านิยม
- **ติดต่อเรา** `/contact` - ฟอร์มติดต่อ, ฟอร์มขอใบเสนอราคา, แผนที่

### ระบบพิเศษ
- **Light/Dark Mode** - สลับธีมสีได้ทันที
- **ระบบ 2 ภาษา** - สลับภาษาไทย/อังกฤษได้ทันที
- **SEO Optimized** - Metadata, Sitemap, Structured Data
- **Responsive Design** - รองรับทุกขนาดหน้าจอ

### ระบบหลังบ้าน
- **Google Sheets Database** - ฟรี 100% ไม่ต้องเช่าฐานข้อมูล
- **Authentication System** - ระบบ Login ปลอดภัยด้วย JWT
- **Admin Dashboard** `/admin` - จัดการเนื้อหาทั้งหมด
- **Image Upload** - อัปโหลดรูปภาพไปยัง Vercel Blob

---

## วิธีตั้งค่า Google Sheets (ฟรี)

### ขั้นตอนที่ 1: สร้าง Google Sheet

1. ไปที่ [Google Sheets](https://sheets.google.com)
2. สร้าง Spreadsheet ใหม่ ตั้งชื่อ "Fire Safety Database"
3. สร้าง 6 sheets (คลิกปุ่ม + ด้านล่าง):
   - `Products`
   - `Blog`
   - `Portfolio`
   - `Contacts`
   - `Users`
   - `Settings`

4. ใส่ headers ในแถวแรกของแต่ละ sheet:

**Products:**
```
id | name | nameTh | category | description | descriptionTh | price | image | standards | features | specs | status
```

**Blog:**
```
id | slug | title | titleTh | excerpt | excerptTh | content | contentTh | image | category | author | publishedAt | status
```

**Portfolio:**
```
id | title | titleTh | description | descriptionTh | client | location | completedAt | category | images | status
```

**Contacts:**
```
id | name | email | phone | company | subject | message | status | createdAt
```

**Users:**
```
id | email | passwordHash | name | role | createdAt | lastLogin
```

**Settings:**
```
key | value | description
```

### ขั้นตอนที่ 2: สร้าง Google Cloud Service Account (ฟรี)

1. ไปที่ [Google Cloud Console](https://console.cloud.google.com)
2. สร้าง Project ใหม่ (ฟรี)
3. ไปที่ "APIs & Services" > "Enable APIs"
4. ค้นหาและเปิดใช้ **Google Sheets API**
5. ไปที่ "Credentials" > "Create Credentials" > "Service Account"
6. ตั้งชื่อ Service Account เช่น "fire-safety-website"
7. คลิก "Done"
8. คลิกที่ Service Account ที่สร้าง > "Keys" > "Add Key" > "Create new key" > "JSON"
9. **ดาวน์โหลดไฟล์ JSON** (สำคัญมาก!)

### ขั้นตอนที่ 3: แชร์ Google Sheet ให้ Service Account

1. เปิดไฟล์ JSON ที่ดาวน์โหลด
2. คัดลอกค่า `client_email` (เช่น `xxx@xxx.iam.gserviceaccount.com`)
3. กลับไปที่ Google Sheet
4. คลิก "Share" (แชร์)
5. วางอีเมลที่คัดลอก
6. เลือก "Editor" (ผู้แก้ไข)
7. คลิก "Send"

### ขั้นตอนที่ 4: ใส่ Environment Variables

ไปที่ v0 > Settings > Vars แล้วใส่ค่าเหล่านี้:

| Variable | ค่า | หาจากไหน |
|----------|-----|----------|
| `GOOGLE_SHEET_ID` | `1ABC...xyz` | URL ของ Google Sheet (ส่วนระหว่าง `/d/` และ `/edit`) |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `xxx@xxx.iam.gserviceaccount.com` | ไฟล์ JSON ช่อง `client_email` |
| `GOOGLE_PRIVATE_KEY` | `-----BEGIN PRIVATE KEY-----\n...` | ไฟล์ JSON ช่อง `private_key` (คัดลอกทั้งหมด) |
| `JWT_SECRET` | `your-secret-key-here` | คิดเองหรือใช้เว็บ randomkeygen.com |

**ตัวอย่างหา GOOGLE_SHEET_ID:**
```
URL: https://docs.google.com/spreadsheets/d/1ABC123xyz456/edit#gid=0
                                          ^^^^^^^^^^^^^^^^
                                          นี่คือ SHEET_ID
```

### ขั้นตอนที่ 5: สร้าง Admin User

หลังจากตั้งค่า Environment Variables แล้ว ให้เพิ่มข้อมูลใน sheet `Users`:

```
id: 1
email: admin@example.com
passwordHash: (ต้องสร้างจากหน้า /login ครั้งแรก หรือใช้ bcrypt online)
name: Admin
role: admin
createdAt: 2024-01-01
lastLogin: 
```

**วิธีง่าย:** ใช้เว็บ [bcrypt-generator.com](https://bcrypt-generator.com/) ใส่รหัสผ่านที่ต้องการ แล้วคัดลอก hash มาวางใน `passwordHash`

---

## วิธี Deploy ไปยัง Google / Vercel

### ตัวเลือกที่ 1: Deploy ผ่าน v0 (แนะนำ)

1. คลิกปุ่ม **"Publish"** ที่มุมขวาบนของ v0
2. เลือก "Deploy to Vercel"
3. เชื่อมต่อ Vercel Account (ฟรี)
4. รอ Deploy เสร็จ (2-3 นาที)
5. ได้ URL เช่น `https://fire-safety.vercel.app`

### ตัวเลือกที่ 2: Download และรันบน VS Code

1. คลิก **... (3 จุด)** ที่มุมขวาบน
2. เลือก **"Download ZIP"**
3. แตกไฟล์ ZIP
4. เปิด VS Code
5. File > Open Folder > เลือกโฟลเดอร์ที่แตก

```bash
# ติดตั้ง dependencies
npm install

# สร้างไฟล์ .env.local
cp .env.example .env.local

# แก้ไข .env.local ใส่ค่าที่ได้จากขั้นตอนก่อนหน้า

# รัน Development Server
npm run dev

# เปิด http://localhost:3000
```

### ตัวเลือกที่ 3: Deploy ผ่าน GitHub + Vercel

1. Download ZIP แล้วสร้าง GitHub Repository
2. Push code ขึ้น GitHub
3. ไปที่ [vercel.com](https://vercel.com) > Import Project
4. เลือก GitHub Repository
5. ใส่ Environment Variables
6. Deploy

---

## การใช้งาน Admin Dashboard

1. ไปที่ `/login`
2. ใส่ email และรหัสผ่านของ Admin
3. ระบบจะพาไปหน้า `/admin`

### Tab ต่างๆ ใน Admin:

| Tab | ทำอะไรได้ |
|-----|----------|
| **Overview** | ดูสถิติภาพรวม |
| **Products** | เพิ่ม/แก้ไข/ลบ สินค้า |
| **Blog** | เพิ่ม/แก้ไข/ลบ บทความ |
| **Portfolio** | เพิ่ม/แก้ไข/ลบ ผลงาน |
| **Contacts** | ดูข้อมูลติดต่อจากลูกค้า |
| **Images** | อัปโหลดรูปภาพ, คัดลอก URL |

### วิธีเพิ่มรูปภาพ:

1. ไปที่ tab "Images"
2. คลิก "Upload Images"
3. เลือกรูปภาพ (JPG, PNG, GIF, WEBP - max 5MB)
4. รอ upload เสร็จ
5. Hover ที่รูป > คลิกปุ่ม Copy
6. นำ URL ไปวางใน Google Sheet ช่อง `image`

---

## โครงสร้างข้อมูลใน Google Sheets

### Products Sheet

| Column | คำอธิบาย | ตัวอย่าง |
|--------|----------|---------|
| id | รหัสสินค้า (unique) | `prod-001` |
| name | ชื่อสินค้า (EN) | `Fire Extinguisher 10LB` |
| nameTh | ชื่อสินค้า (TH) | `ถังดับเพลิง 10 ปอนด์` |
| category | หมวดหมู่ | `extinguisher` |
| description | รายละเอียด (EN) | `ABC Dry Chemical...` |
| descriptionTh | รายละเอียด (TH) | `ผงเคมีแห้ง ABC...` |
| price | ราคา | `2500` |
| image | URL รูปภาพ | `https://...` |
| standards | มาตรฐาน | `มอก., NFPA` |
| features | คุณสมบัติ | `ใช้งานง่าย, ทนทาน` |
| specs | สเปก | `ขนาด: 10LB, น้ำหนัก: 8kg` |
| status | สถานะ | `published` หรือ `draft` |

### Blog Sheet

| Column | คำอธิบาย | ตัวอย่าง |
|--------|----------|---------|
| id | รหัสบทความ | `blog-001` |
| slug | URL slug | `how-to-choose-extinguisher` |
| title | หัวข้อ (EN) | `How to Choose...` |
| titleTh | หัวข้อ (TH) | `วิธีเลือกถังดับเพลิง` |
| excerpt | บทคัดย่อ (EN) | `Learn how to...` |
| excerptTh | บทคัดย่อ (TH) | `เรียนรู้วิธี...` |
| content | เนื้อหา (EN) | `Full article content...` |
| contentTh | เนื้อหา (TH) | `เนื้อหาบทความ...` |
| image | URL รูปภาพ | `https://...` |
| category | หมวดหมู่ | `knowledge` |
| author | ผู้เขียน | `Admin` |
| publishedAt | วันที่เผยแพร่ | `2024-01-15` |
| status | สถานะ | `published` |

---

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Fonts:** Noto Sans Thai + Roboto
- **Database:** Google Sheets (free)
- **Image Storage:** Vercel Blob
- **Authentication:** JWT + bcrypt
- **Deployment:** Vercel

---

## Troubleshooting

### ปัญหา: "Google Sheets configuration is incomplete"
- ตรวจสอบว่าใส่ Environment Variables ครบทั้ง 4 ตัว
- ตรวจสอบว่า `GOOGLE_PRIVATE_KEY` คัดลอกมาถูกต้อง (รวม `-----BEGIN...` และ `-----END...`)

### ปัญหา: "Failed to get access token"
- ตรวจสอบว่าเปิดใช้ Google Sheets API แล้ว
- ตรวจสอบว่าแชร์ Google Sheet ให้ Service Account email แล้ว

### ปัญหา: "Invalid credentials" เมื่อ Login
- ตรวจสอบว่ามี User ใน sheet `Users` แล้ว
- ตรวจสอบว่า `passwordHash` ถูกต้อง

### ปัญหา: รูปภาพไม่แสดง
- ตรวจสอบว่า URL รูปภาพถูกต้อง
- ตรวจสอบว่ารูปภาพเป็น public URL

---

## Support

หากมีปัญหาในการใช้งาน:
1. ดู Troubleshooting ด้านบน
2. ตรวจสอบ Browser Console (F12)
3. ตรวจสอบ Vercel Logs

---

Built with v0 by Vercel
