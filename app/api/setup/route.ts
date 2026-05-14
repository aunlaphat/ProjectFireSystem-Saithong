import { NextResponse } from "next/server"
import { getGoogleSheetsDB, WORKSHEETS } from "@/lib/google-sheets-db"
import { hashPassword } from "@/lib/auth"

// API สำหรับสร้าง Admin คนแรก (ใช้ได้ครั้งเดียว)
export async function POST(request: Request) {
  try {
    const { email, password, name, setupKey } = await request.json()

    // ตรวจสอบ setup key (ป้องกันคนอื่นสร้าง admin)
    if (setupKey !== "create-first-admin-2024") {
      return NextResponse.json({ error: "Invalid setup key" }, { status: 403 })
    }

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 })
    }

    const db = getGoogleSheetsDB()

    // ตรวจสอบว่ามี admin อยู่แล้วหรือไม่
    const users = await db.readSheet(WORKSHEETS.USERS)
    const existingAdmin = users.find((u: Record<string, string>) => u.role === "admin")

    if (existingAdmin) {
      return NextResponse.json({ error: "Admin already exists. Use /login to sign in." }, { status: 400 })
    }

    // สร้าง admin คนแรก
    const passwordHash = await hashPassword(password)
    const admin = {
      id: `admin-${Date.now()}`,
      email,
      passwordHash,
      name,
      role: "admin",
      createdAt: new Date().toISOString(),
      lastLogin: "",
    }

    await db.addRow(WORKSHEETS.USERS, admin)

    return NextResponse.json({
      success: true,
      message: "Admin created successfully! You can now login at /login",
      user: {
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    })
  } catch (error) {
    console.error("Setup error:", error)
    return NextResponse.json({ error: "Setup failed: " + (error as Error).message }, { status: 500 })
  }
}

// ตรวจสอบสถานะการ setup
export async function GET() {
  try {
    const db = getGoogleSheetsDB()
    const users = await db.readSheet(WORKSHEETS.USERS)
    const hasAdmin = users.some((u: Record<string, string>) => u.role === "admin")

    return NextResponse.json({
      hasAdmin,
      message: hasAdmin ? "Admin exists. Use /login to sign in." : "No admin yet. Use POST /api/setup to create one.",
    })
  } catch (error) {
    return NextResponse.json({
      hasAdmin: false,
      error: "Could not check: " + (error as Error).message,
    })
  }
}
