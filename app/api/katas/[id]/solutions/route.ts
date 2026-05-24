import { db } from "@/lib/db"
import { solutions } from "@/lib/db/schema"
import { NextRequest, NextResponse } from "next/server"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params
    const kataId = parseInt(idStr)
    const { language, code } = await request.json()

    if (!language || !code) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = db
      .insert(solutions)
      .values({
        kataId,
        language,
        code,
      })
      .returning()
      .get()

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error("POST /api/katas/[id]/solutions error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
