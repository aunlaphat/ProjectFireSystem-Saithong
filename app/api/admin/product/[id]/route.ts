import { NextResponse } from "next/server"
import { getGoogleSheetsDB, WORKSHEETS } from "@/lib/google-sheets-db"
import { verifySession } from "@/lib/auth"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Verify admin session
    const session = await verifySession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const updates = await request.json()
    const db = getGoogleSheetsDB()

    // Find the product row
    const result = await db.findRow(WORKSHEETS.PRODUCTS, "id", id)
    if (!result) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    // Update the row with new data
    const updatedData = { ...result.row, ...updates }
    await db.updateRow(WORKSHEETS.PRODUCTS, result.index, updatedData)

    return NextResponse.json({ success: true, data: updatedData })
  } catch (error) {
    console.error("Error updating product:", error)
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifySession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const db = getGoogleSheetsDB()

    const result = await db.findRow(WORKSHEETS.PRODUCTS, "id", id)
    if (!result) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    await db.deleteRow(WORKSHEETS.PRODUCTS, result.index)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting product:", error)
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 })
  }
}
