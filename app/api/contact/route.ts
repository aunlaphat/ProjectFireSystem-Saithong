import { NextResponse } from "next/server"
import { getGoogleSheetsDB, WORKSHEETS } from "@/lib/google-sheets-db"

export async function POST(request: Request) {
  try {
    const data = await request.json()

    const db = getGoogleSheetsDB()

    // Add contact submission to Google Sheets
    await db.addRow(WORKSHEETS.CONTACTS, {
      id: `contact-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone || "",
      company: data.company || "",
      subject: data.subject || data.type || "General Inquiry",
      message: data.message,
      createdAt: new Date().toISOString(),
      status: "new",
    })

    return NextResponse.json({ success: true, message: "Contact submitted successfully" })
  } catch (error) {
    console.error("Error submitting contact:", error)
    return NextResponse.json({ error: "Failed to submit contact" }, { status: 500 })
  }
}
