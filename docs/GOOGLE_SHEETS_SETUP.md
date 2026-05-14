# คู่มือตั้งค่า Google Sheets เป็นฐานข้อมูล (ฟรี 100%)

## สิ่งที่ต้องเตรียม
- Google Account (Gmail ปกติ)
- ไม่ต้องเสียเงินใดๆ ทั้งสิ้น

---

## ขั้นตอนที่ 1: สร้าง Google Sheet

### 1.1 สร้าง Spreadsheet ใหม่
1. ไปที่ [Google Sheets](https://sheets.google.com)
2. คลิก **+ Blank** เพื่อสร้างไฟล์ใหม่
3. ตั้งชื่อไฟล์ว่า **"FireSafety-Database"**

### 1.2 สร้าง Sheets (แท็บ) ตามนี้
สร้าง 6 sheets โดยคลิกที่ **+** ด้านล่างซ้าย:

#### Sheet 1: Products
แถวแรก (Headers):
```
id | name | nameTh | category | description | descriptionTh | price | image | standards | features | specs | status
```

#### Sheet 2: Blog
แถวแรก (Headers):
```
id | slug | title | titleTh | excerpt | excerptTh | content | contentTh | image | category | author | publishedAt | status
```

#### Sheet 3: Portfolio
แถวแรก (Headers):
```
id | title | titleTh | description | descriptionTh | client | location | completedAt | category | images | status
```

#### Sheet 4: Contacts
แถวแรก (Headers):
```
id | name | email | phone | company | subject | message | status | createdAt
```

#### Sheet 5: Users
แถวแรก (Headers):
```
id | email | passwordHash | name | role | createdAt | lastLogin
```

#### Sheet 6: Settings
แถวแรก (Headers):
```
key | value | description
```

### 1.3 คัดลอก Spreadsheet ID
- ดูที่ URL ของ Google Sheet ของคุณ
- จะมีรูปแบบ: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
- คัดลอกส่วน **SPREADSHEET_ID** ไว้

ตัวอย่าง:
```
URL: https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit
Spreadsheet ID: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms
```

---

## ขั้นตอนที่ 2: สร้าง Google Cloud Service Account (ฟรี)

### 2.1 เข้า Google Cloud Console
1. ไปที่ [Google Cloud Console](https://console.cloud.google.com)
2. ล็อกอินด้วย Google Account เดียวกับที่สร้าง Sheet

### 2.2 สร้าง Project ใหม่
1. คลิกที่ dropdown ด้านบน (ข้าง Google Cloud logo)
2. คลิก **New Project**
3. ตั้งชื่อ: **FireSafety-Website**
4. คลิก **Create**
5. รอสักครู่แล้วเลือก Project ที่สร้าง

### 2.3 เปิดใช้ Google Sheets API
1. ไปที่ **APIs & Services** > **Library**
2. ค้นหา **"Google Sheets API"**
3. คลิก **Enable**

### 2.4 สร้าง Service Account
1. ไปที่ **APIs & Services** > **Credentials**
2. คลิก **+ CREATE CREDENTIALS** > **Service account**
3. กรอกข้อมูล:
   - Service account name: `firesafety-sheets`
   - Service account ID: จะถูกสร้างอัตโนมัติ
4. คลิก **CREATE AND CONTINUE**
5. ข้าม Role (คลิก **CONTINUE**)
6. คลิก **DONE**

### 2.5 สร้าง Key สำหรับ Service Account
1. ในหน้า Credentials คลิกที่ Service Account ที่สร้าง
2. ไปที่แท็บ **KEYS**
3. คลิก **ADD KEY** > **Create new key**
4. เลือก **JSON** แล้วคลิก **CREATE**
5. ไฟล์ JSON จะถูกดาวน์โหลดอัตโนมัติ

### 2.6 เปิดไฟล์ JSON ที่ดาวน์โหลด
จะเห็นข้อมูลประมาณนี้:
```json
{
  "type": "service_account",
  "project_id": "your-google-cloud-project-id",
  "private_key_id": "abc123...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvg...\n-----END PRIVATE KEY-----\n",
  "client_email": "your-service-account@your-google-cloud-project-id.iam.gserviceaccount.com",
  "client_id": "123456789",
  ...
}
```

**คัดลอกค่าเหล่านี้ไว้:**
- `client_email` = **GOOGLE_SERVICE_ACCOUNT_EMAIL**
- `private_key` = **GOOGLE_PRIVATE_KEY**

---

## ขั้นตอนที่ 3: แชร์ Google Sheet ให้ Service Account

### 3.1 กลับไปที่ Google Sheet
1. เปิด Google Sheet ที่สร้างไว้
2. คลิกปุ่ม **Share** (มุมขวาบน)
3. ในช่อง "Add people and groups" ใส่ **client_email** ที่คัดลอกไว้
   - ตัวอย่าง: `your-service-account@your-google-cloud-project-id.iam.gserviceaccount.com`
4. เลือก **Editor** (ให้สิทธิ์แก้ไข)
5. ติ๊กออก "Notify people"
6. คลิก **Share**

---

## ขั้นตอนที่ 4: ตั้งค่า Environment Variables

### 4.1 ค่าที่ต้องใช้ (3 ค่า)

| Variable | ค่าที่ต้องใส่ | หาจากไหน |
|----------|-------------|---------|
| `GOOGLE_SHEET_ID` | Spreadsheet ID | URL ของ Google Sheet |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | client_email | ไฟล์ JSON ที่ดาวน์โหลด |
| `GOOGLE_PRIVATE_KEY` | private_key | ไฟล์ JSON ที่ดาวน์โหลด |
| `JWT_SECRET` | รหัสลับสำหรับ JWT | สร้างเองด้วยคำสั่ง `openssl rand -base64 32` หรือใช้เว็บ random string generator |

### 4.2 วิธีใส่ใน v0
1. ไปที่ sidebar ซ้ายมือใน v0
2. คลิก **Vars**
3. เพิ่ม environment variables ทั้ง 4 ตัว

### 4.3 ตัวอย่างค่า
```
GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms

GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-google-cloud-project-id.iam.gserviceaccount.com

GOOGLE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0B...\n-----END PRIVATE KEY-----\n

JWT_SECRET=your-super-secret-key-here-make-it-long
```

**สำคัญ:** สำหรับ GOOGLE_PRIVATE_KEY ให้คัดลอกทั้งหมดรวม `-----BEGIN PRIVATE KEY-----` และ `-----END PRIVATE KEY-----`

---

## ขั้นตอนที่ 5: เพิ่มผู้ใช้ Admin คนแรก

### 5.1 ไปที่ Sheet "Users"
เพิ่มข้อมูลแถวที่ 2:

| id | email | passwordHash | name | role | createdAt | lastLogin |
|----|-------|--------------|------|------|-----------|-----------|
| 1 | admin@example.com | (ต้อง hash) | Admin | admin | 2024-01-01 | 2024-01-01 |

### 5.2 สร้าง Password Hash
ใช้เว็บ [bcrypt-generator.com](https://bcrypt-generator.com):
1. ใส่รหัสผ่านที่ต้องการ เช่น `Admin@123`
2. คลิก **Hash!**
3. คัดลอก hash ที่ได้ไปใส่ในช่อง passwordHash

ตัวอย่าง hash ของ "Admin@123":
```
$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZRGdjGj/n3.QEuJ6.W8jX1a.Z5u6e
```

---

## ขั้นตอนที่ 6 (เสริม): ตั้งค่า Vercel Blob สำหรับอัปโหลดรูป

### 6.1 ไปที่ Vercel Dashboard
1. เข้า [Vercel Dashboard](https://vercel.com/dashboard)
2. เลือก Project ของคุณ
3. ไปที่ **Storage** > **Create Database** > **Blob**
4. ตั้งชื่อและสร้าง

### 6.2 คัดลอก Token
- คัดลอก `BLOB_READ_WRITE_TOKEN` ไปใส่ใน Environment Variables

---

## สรุป Environment Variables ทั้งหมด

```bash
# Google Sheets (จำเป็น)
GOOGLE_SHEET_ID=your-spreadsheet-id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n

# Authentication (จำเป็น)
JWT_SECRET=your-super-secret-jwt-key-make-it-long-and-random

# Image Upload (เสริม - ถ้าต้องการอัปโหลดรูป)
BLOB_READ_WRITE_TOKEN=vercel_blob_token_here
```

---

## ทดสอบการเชื่อมต่อ

หลังตั้งค่าเสร็จ:
1. รีเฟรชหน้าเว็บ
2. ลองเข้าหน้า `/login`
3. ใส่ email และ password ที่ตั้งไว้
4. ถ้าล็อกอินได้ = เชื่อมต่อสำเร็จ!

---

## ปัญหาที่พบบ่อย

### Error: "Google Sheets configuration is incomplete"
- ตรวจสอบว่าใส่ Environment Variables ครบทั้ง 3 ตัว

### Error: "Failed to get access token"
- ตรวจสอบว่า GOOGLE_PRIVATE_KEY ถูกต้อง (รวม \n ด้วย)
- ตรวจสอบว่าเปิดใช้ Google Sheets API แล้ว

### Error: "The caller does not have permission"
- ตรวจสอบว่าแชร์ Google Sheet ให้ Service Account แล้ว
- ตรวจสอบว่าให้สิทธิ์ Editor

### ไม่สามารถล็อกอินได้
- ตรวจสอบว่า email และ passwordHash ใน Sheet ถูกต้อง
- ตรวจสอบว่า role เป็น "admin"

---

## ค่าใช้จ่าย

| รายการ | ราคา |
|--------|------|
| Google Sheets | ฟรี |
| Google Cloud Service Account | ฟรี |
| Google Sheets API | ฟรี (มี quota 500 requests/100 seconds) |
| Vercel Blob (เสริม) | ฟรี 1GB |

**รวม: ฟรี 100%** (ภายใต้การใช้งานปกติ)
