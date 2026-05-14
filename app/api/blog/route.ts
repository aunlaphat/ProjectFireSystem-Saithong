import { NextResponse } from "next/server"
import { getGoogleSheetsDB, WORKSHEETS } from "@/lib/google-sheets-db"

export async function GET() {
  try {
    const db = getGoogleSheetsDB()
    const posts = await db.readSheet(WORKSHEETS.BLOG)

    return NextResponse.json({ posts })
  } catch (error) {
    console.error("Error fetching blog posts:", error)
    return NextResponse.json({ error: "Failed to fetch blog posts" }, { status: 500 })
  }
}
