# 🚀 Quick Start Guide

คู่มือเริ่มต้นใช้งานเว็บไซต์ระบบดับเพลิงอย่างรวดเร็ว

## ขั้นตอนที่ 1: ตั้งค่า Environment Variables

อ่านรายละเอียดใน `docs/ENVIRONMENT_VARIABLES.md`

**สรุปสั้นๆ:**
1. สร้าง Azure AD App Registration
2. ได้ Client ID, Client Secret, Tenant ID
3. สร้าง Excel file ใน OneDrive
4. หา File ID และ Drive ID
5. สร้าง JWT Secret
6. เพิ่มทั้งหมดใน Vercel/v0 Vars

---

## ขั้นตอนที่ 2: สร้างโครงสร้าง Excel Database

อ่านรายละเอียดใน `docs/EXCEL_SETUP.md`

**สร้าง Sheets ต่อไปนี้ใน Excel:**

### Sheet: Products
| id | name_th | name_en | category | price | description_th | description_en | image | datasheet | certification | status |
|----|---------|---------|----------|-------|----------------|----------------|-------|-----------|---------------|--------|

### Sheet: Blog
| id | title_th | title_en | slug | excerpt_th | excerpt_en | content_th | content_en | author | category | image | published_date | status |
|----|----------|----------|------|------------|------------|------------|------------|--------|----------|-------|----------------|--------|

### Sheet: Portfolio
| id | title_th | title_en | client | category | description_th | description_en | location | completion_date | images | featured | status |
|----|----------|----------|--------|----------|----------------|----------------|----------|-----------------|--------|----------|--------|

### Sheet: Contacts
| id | name | email | phone | company | message | service_type | created_at | status |
|----|------|-------|-------|---------|---------|--------------|------------|--------|

### Sheet: Users
| id | email | password_hash | name | role | created_at | last_login | status |
|----|-------|---------------|------|------|------------|------------|--------|

### Sheet: Leads
| id | email | name | phone | source | created_at | status |
|----|-------|------|-------|--------|------------|--------|

---

## ขั้นตอนที่ 3: สร้าง Admin User แรก

### วิธีที่ 1: ใช้ API Route (แนะนำ)
1. Deploy เว็บไซต์ก่อน
2. เปิด Browser Console (F12)
3. รันคำสั่ง:

```javascript
fetch('/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@yourdomain.com',
    password: 'YourSecurePassword123!',
    name: 'Admin User'
  })
}).then(r => r.json()).then(console.log)
```

### วิธีที่ 2: เพิ่มใน Excel โดยตรง
1. เปิด Excel file
2. ไปที่ Sheet `Users`
3. เพิ่มแถวใหม่:
   - id: `1`
   - email: `admin@yourdomain.com`
   - password_hash: ใช้ [Bcrypt Generator](https://bcrypt-generator.com/) (rounds: 10)
   - name: `Admin User`
   - role: `admin`
   - created_at: `2026-01-10T00:00:00Z`
   - status: `active`

---

## ขั้นตอนที่ 4: Login เข้า Admin Dashboard

1. ไปที่ `/login`
2. กรอก Email และ Password ที่สร้างไว้
3. คลิก **Login**
4. ระบบจะพาไปที่ `/admin` โดยอัตโนมัติ

---

## ขั้นตอนที่ 5: เพิ่มข้อมูลในระบบ

### จัดการสินค้า (Products)
1. ไปที่ Admin Dashboard → **Products**
2. คลิก **Add New Product**
3. กรอกข้อมูล:
   - ชื่อสินค้า (ไทย/อังกฤษ)
   - หมวดหมู่
   - ราคา
   - คำอธิบาย
   - อัปโหลดรูปภาพ
   - ใส่ลิงก์ Datasheet (ถ้ามี)
   - มาตรฐาน (มอก., NFPA, UL, FM)
4. คลิก **Save**

### จัดการบทความ (Blog)
1. ไปที่ Admin Dashboard → **Blog**
2. คลิก **Add New Post**
3. กรอกข้อมูล:
   - หัวข้อ (ไทย/อังกฤษ)
   - Slug (สำหรับ URL)
   - Excerpt (คำอธิบายสั้น)
   - เนื้อหา
   - หมวดหมู่
   - อัปโหลดรูปภาพหน้าปก
   - ผู้เขียน
5. คลิก **Publish**

### จัดการผลงาน (Portfolio)
1. ไปที่ Admin Dashboard → **Portfolio**
2. คลิก **Add New Project**
3. กรอกข้อมูล:
   - ชื่อโครงการ
   - ลูกค้า
   - หมวดหมู่
   - คำอธิบาย
   - สถานที่
   - วันที่แล้วเสร็จ
   - อัปโหลดรูปภาพ (หลายรูป)
   - เลือก Featured (ถ้าต้องการให้แสดงในหน้าแรก)
4. คลิก **Save**

### อัปโหลดรูปภาพ
1. ไปที่ Admin Dashboard → **Images**
2. คลิก **Upload Images**
3. เลือกไฟล์รูปภาพ (JPG, PNG, WebP, GIF)
4. ระบบจะอัปโหลดไปยัง OneDrive
5. คัดลอก URL ที่ได้มาใช้

---

## ขั้นตอนที่ 6: ตรวจสอบหน้าเว็บ

### หน้าหลัก
- `/` - หน้าแรก
- `/products` - สินค้าทั้งหมด
- `/products/[id]` - รายละเอียดสินค้า
- `/services` - บริการ
- `/services/[id]` - รายละเอียดบริการ
- `/portfolio` - ผลงาน
- `/standards` - มาตรฐาน/ใบรับรอง
- `/blog` - บทความ
- `/blog/[slug]` - รายละเอียดบทความ
- `/about` - เกี่ยวกับเรา
- `/contact` - ติดต่อเรา

### Admin Pages
- `/login` - หน้า Login
- `/admin` - Admin Dashboard

---

## ⚙️ ฟีเจอร์พิเศษ

### Light/Dark Mode
- คลิกปุ่มดวงอาทิตย์/ดวงจันทร์ที่มุมขวาบนของ Header
- ระบบจะบันทึกการตั้งค่าใน Browser

### สลับภาษา (ไทย/English)
- คลิกปุ่มธงที่ Header (ไทย 🇹🇭 / ENG)
- ระบบจะแปลทั้งเว็บไซต์ทันที

### ดาวน์โหลดเอกสาร
- หน้า Standards มี Catalog, Datasheet, Checklist
- ไฟล์ Checklist ต้องกรอกอีเมลก่อนดาวน์โหลด (เก็บ Lead)

### ฟอร์มติดต่อ/ขอใบเสนอราคา
- หน้า Contact มีฟอร์มที่จะส่งข้อมูลเข้า Excel Sheet `Contacts`
- สามารถดูรายการที่ส่งมาได้ใน Admin Dashboard

---

## 🔧 การแก้ไขปัญหา

### ปัญหา: ไม่สามารถ Login ได้
**แก้ไข:**
1. ตรวจสอบ `JWT_SECRET` ใน Environment Variables
2. ตรวจสอบว่า User มีอยู่ใน Excel Sheet `Users`
3. ตรวจสอบว่า password_hash ถูกต้อง (ต้อง bcrypt)
4. เปิด Console (F12) ดู error message

### ปัญหา: ไม่สามารถเพิ่มข้อมูลใน Admin ได้
**แก้ไข:**
1. ตรวจสอบ Microsoft Graph API credentials
2. ตรวจสอบว่า Excel File ID และ Drive ID ถูกต้อง
3. ตรวจสอบว่ามี API Permissions ครบ (Files.ReadWrite.All, Sites.ReadWrite.All)
4. Grant admin consent ใน Azure AD

### ปัญหา: รูปภาพไม่แสดง
**แก้ไข:**
1. ตรวจสอบว่าอัปโหลดไปยัง OneDrive สำเร็จ
2. ตรวจสอบว่า URL ถูกต้อง
3. ตรวจสอบว่าไฟล์เป็น public share หรือมี permission

### ปัญหา: ภาษาไม่เปลี่ยน
**แก้ไข:**
1. Clear Browser Cache
2. ตรวจสอบว่า LanguageProvider wrap ทั้ง App แล้ว
3. ตรวจสอบ Console (F12) มี error หรือไม่

---

## 📱 Mobile/Tablet Support

เว็บไซต์รองรับทุกขนาดหน้าจอ:
- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

---

## 🚀 Deploy ไปยัง Vercel

1. คลิกปุ่ม **Publish** ใน v0
2. หรือ Push code ไปยัง GitHub แล้วเชื่อมกับ Vercel
3. ตั้งค่า Environment Variables ใน Vercel Dashboard
4. Deploy!

---

## ✅ Checklist สำหรับ Go Live

- [ ] ตั้งค่า Environment Variables ครบทุกตัว
- [ ] สร้าง Excel Database พร้อม Sheets ทั้งหมด
- [ ] สร้าง Admin User แรก
- [ ] เพิ่มข้อมูลสินค้าอย่างน้อย 5 รายการ
- [ ] เพิ่มบทความอย่างน้อย 3 บทความ
- [ ] เพิ่มผลงานอย่างน้อย 5 โครงการ
- [ ] ทดสอบฟอร์มติดต่อ
- [ ] ทดสอบระบบ Light/Dark Mode
- [ ] ทดสอบการสลับภาษา
- [ ] ทดสอบ SEO (Google Search Console)
- [ ] ทดสอบบน Mobile/Tablet
- [ ] ตรวจสอบความเร็วเว็บไซต์ (PageSpeed Insights)

---

## 🎉 เสร็จสิ้น!

ยินดีด้วย! เว็บไซต์ระบบดับเพลิงของคุณพร้อมใช้งานแล้ว

หากมีคำถามเพิ่มเติม สามารถดูเอกสารอื่นๆ ได้ที่:
- `docs/ENVIRONMENT_VARIABLES.md` - รายละเอียด Environment Variables
- `docs/EXCEL_SETUP.md` - วิธีตั้งค่า Excel Database
- `README.md` - ภาพรวมโปรเจกต์
