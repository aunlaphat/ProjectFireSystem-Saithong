# Environment Variables Setup Guide

คู่มือการตั้งค่า Environment Variables สำหรับเว็บไซต์ระบบดับเพลิง

---

## รายการ Environment Variables ที่ต้องใช้ (4 ตัวหลัก)

| Variable | จำเป็น | คำอธิบาย |
|----------|--------|---------|
| `GOOGLE_SHEET_ID` | ใช่ | ID ของ Google Sheet |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | ใช่ | Email ของ Service Account |
| `GOOGLE_PRIVATE_KEY` | ใช่ | Private Key จาก Service Account |
| `JWT_SECRET` | ใช่ | รหัสลับสำหรับ JWT Authentication |
| `BLOB_READ_WRITE_TOKEN` | ไม่ | สำหรับอัปโหลดรูป (Vercel Blob) |

---

## วิธีหาค่าแต่ละตัว

### 1. GOOGLE_SHEET_ID

**หาจากไหน:** URL ของ Google Sheet

1. เปิด Google Sheet ที่สร้างไว้
2. ดู URL จะมีรูปแบบ:
   ```
   https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit
   ```
3. คัดลอกส่วนระหว่าง `/d/` และ `/edit`
   ```
   GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms
   ```

---

### 2. GOOGLE_SERVICE_ACCOUNT_EMAIL และ GOOGLE_PRIVATE_KEY

**หาจากไหน:** ไฟล์ JSON ที่ดาวน์โหลดจาก Google Cloud Console

เปิดไฟล์ JSON จะเห็น:
```json
{
  "client_email": "firesafety@your-project.iam.gserviceaccount.com",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvg...\n-----END PRIVATE KEY-----\n"
}
```

- `client_email` = **GOOGLE_SERVICE_ACCOUNT_EMAIL**
- `private_key` = **GOOGLE_PRIVATE_KEY**

**สำคัญ:** คัดลอก private_key ทั้งหมดรวม `-----BEGIN PRIVATE KEY-----` และ `-----END PRIVATE KEY-----`

---

### 3. JWT_SECRET

**หาจากไหน:** สร้างเอง

วิธีสร้าง (เลือกวิธีใดก็ได้):

**วิธีที่ 1: ใช้เว็บ Random String Generator**
- ไปที่ [randomkeygen.com](https://randomkeygen.com)
- เลือก "CodeIgniter Encryption Keys" หรือ "504-bit WPA Key"
- คัดลอกค่าที่ได้

**วิธีที่ 2: ใช้ Terminal**
```bash
openssl rand -base64 32
```

**วิธีที่ 3: คิดเอง**
- สร้างรหัสยาวๆ อย่างน้อย 32 ตัวอักษร
- ผสม ตัวอักษร ตัวเลข และอักขระพิเศษ
- ตัวอย่าง: `FireSafety2024!SecretKey@Thailand#Bangkok`

---

### 4. BLOB_READ_WRITE_TOKEN (ไม่จำเป็น)

**หาจากไหน:** Vercel Dashboard

ถ้าต้องการอัปโหลดรูปภาพผ่าน Admin:

1. ไปที่ [Vercel Dashboard](https://vercel.com/dashboard)
2. เลือกโปรเจกต์
3. ไปที่ **Storage** > **Create** > **Blob**
4. ตั้งชื่อและสร้าง
5. คัดลอก `BLOB_READ_WRITE_TOKEN`

**หมายเหตุ:** ถ้าไม่ตั้งค่านี้ ระบบอัปโหลดรูปจะไม่ทำงาน แต่เว็บไซต์ส่วนอื่นยังใช้งานได้ปกติ

---

## วิธีเพิ่ม Environment Variables ใน v0

1. ไปที่ **Sidebar** ด้านซ้าย
2. คลิก **Vars**
3. เพิ่มทีละตัว:

| Key | Value |
|-----|-------|
| `GOOGLE_SHEET_ID` | ID จาก URL |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | client_email จาก JSON |
| `GOOGLE_PRIVATE_KEY` | private_key จาก JSON |
| `JWT_SECRET` | รหัสที่สร้างเอง |

---

## ตัวอย่างค่าจริง

```bash
GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms

GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-google-cloud-project-id.iam.gserviceaccount.com

GOOGLE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC7...\n-----END PRIVATE KEY-----\n

JWT_SECRET=FireSafety2024!SecretKey@Thailand#Bangkok123
```

---

## ปัญหาที่พบบ่อย

| ปัญหา | สาเหตุ | วิธีแก้ |
|-------|--------|--------|
| "Configuration is incomplete" | ไม่ได้ใส่ค่าครบ | ตรวจสอบว่าใส่ครบทั้ง 4 ตัว |
| "Failed to get access token" | Private Key ผิด | ตรวจสอบว่าคัดลอกมาครบทั้งหมด |
| "Permission denied" | ไม่ได้แชร์ Sheet | แชร์ Sheet ให้ Service Account |
| ล็อกอินไม่ได้ | ข้อมูล User ผิด | ตรวจสอบข้อมูลใน Sheet "Users" |

---

## ค่าใช้จ่าย: ฟรี 100%

| รายการ | ราคา |
|--------|------|
| Google Sheets | ฟรี |
| Google Cloud Service Account | ฟรี |
| Google Sheets API | ฟรี |
| Vercel Blob (1GB) | ฟรี |

---

## ดูคู่มือฉบับเต็ม

สำหรับขั้นตอนละเอียดในการสร้าง Service Account และตั้งค่าทุกอย่าง:
**docs/GOOGLE_SHEETS_SETUP.md**
