import { NextResponse } from "next/server"
import { getGoogleSheetsDB, WORKSHEETS } from "@/lib/google-sheets-db"

// Generic API to read/write data from any Google Sheet
export async function GET(request: Request, { params }: { params: Promise<{ sheet: string }> }) {
  try {
    const { sheet } = await params
    const sheetName = getSheetName(sheet)

    if (!sheetName) {
      return NextResponse.json({ error: "Invalid sheet name" }, { status: 400 })
    }

    const db = getGoogleSheetsDB()
    const data = await db.readSheet(sheetName)

    // Filter out unpublished items for public requests
    const url = new URL(request.url)
    const includeUnpublished = url.searchParams.get("all") === "true"

    const filteredData = includeUnpublished
      ? data
      : data.filter((row) => row.status !== "draft" && row.status !== "unpublished")

    return NextResponse.json({ success: true, data: filteredData })
  } catch (error) {
    console.error("Error fetching data:", error)
    // Return empty array instead of error for graceful fallback
    return NextResponse.json({ success: true, data: [] })
  }
}

// Add new row
export async function POST(request: Request, { params }: { params: Promise<{ sheet: string }> }) {
  try {
    const { sheet } = await params
    const sheetName = getSheetName(sheet)

    if (!sheetName) {
      return NextResponse.json({ error: "Invalid sheet name" }, { status: 400 })
    }

    const body = await request.json()
    const db = getGoogleSheetsDB()

    // Add ID and timestamp if not provided
    const data = {
      id: body.id || `${Date.now()}`,
      createdAt: body.createdAt || new Date().toISOString(),
      ...body,
    }

    await db.addRow(sheetName, data)

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("Error adding data:", error)
    return NextResponse.json({ error: "Failed to add data" }, { status: 500 })
  }
}

// Update row
export async function PUT(request: Request, { params }: { params: Promise<{ sheet: string }> }) {
  try {
    const { sheet } = await params
    const sheetName = getSheetName(sheet)

    if (!sheetName) {
      return NextResponse.json({ error: "Invalid sheet name" }, { status: 400 })
    }

    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 })
    }

    const db = getGoogleSheetsDB()
    const result = await db.findRow(sheetName, "id", id)

    if (!result) {
      return NextResponse.json({ error: "Row not found" }, { status: 404 })
    }

    // Merge existing data with updates
    const updatedRow = { ...result.row, ...updateData, updatedAt: new Date().toISOString() }
    await db.updateRow(sheetName, result.index, updatedRow)

    return NextResponse.json({ success: true, data: updatedRow })
  } catch (error) {
    console.error("Error updating data:", error)
    return NextResponse.json({ error: "Failed to update data" }, { status: 500 })
  }
}

// Delete row
export async function DELETE(request: Request, { params }: { params: Promise<{ sheet: string }> }) {
  try {
    const { sheet } = await params
    const sheetName = getSheetName(sheet)

    if (!sheetName) {
      return NextResponse.json({ error: "Invalid sheet name" }, { status: 400 })
    }

    const { id } = await request.json()

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 })
    }

    const db = getGoogleSheetsDB()
    const result = await db.findRow(sheetName, "id", id)

    if (!result) {
      return NextResponse.json({ error: "Row not found" }, { status: 404 })
    }

    await db.deleteRow(sheetName, result.index)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting data:", error)
    return NextResponse.json({ error: "Failed to delete data" }, { status: 500 })
  }
}

function getSheetName(slug: string): string | null {
  const mapping: Record<string, string> = {
    products: WORKSHEETS.PRODUCTS,
    blog: WORKSHEETS.BLOG,
    portfolio: WORKSHEETS.PORTFOLIO,
    contacts: WORKSHEETS.CONTACTS,
    users: WORKSHEETS.USERS,
    settings: WORKSHEETS.SETTINGS,
  }
  return mapping[slug.toLowerCase()] || null
}
