import { NextResponse } from "next/server"
import { getGoogleSheetsDB, WORKSHEETS } from "@/lib/google-sheets-db"

export async function GET() {
  try {
    const db = getGoogleSheetsDB()
    const products = await db.readSheet(WORKSHEETS.PRODUCTS)

    return NextResponse.json({ products })
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
