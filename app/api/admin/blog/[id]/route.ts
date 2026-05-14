import { NextResponse } from "next/server"
import { getGoogleSheetsDB, WORKSHEETS } from "@/lib/google-sheets-db"
import { verifySession } from "@/lib/auth"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifySession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const updates = await request.json()
    const db = getGoogleSheetsDB()

    const result = await db.findRow(WORKSHEETS.BLOG, "id", id)
    if (!result) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 })
    }

    const updatedData = { ...result.row, ...updates }
    await db.updateRow(WORKSHEETS.BLOG, result.index, updatedData)

    return NextResponse.json({ success: true, data: updatedData })
  } catch (error) {
    console.error("Error updating blog:", error)
    return NextResponse.json({ error: "Failed to update blog" }, { status: 500 })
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

    const result = await db.findRow(WORKSHEETS.BLOG, "id", id)
    if (!result) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 })
    }

    await db.deleteRow(WORKSHEETS.BLOG, result.index)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting blog:", error)
    return NextResponse.json({ error: "Failed to delete blog" }, { status: 500 })
  }
}
