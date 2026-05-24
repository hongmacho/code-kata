import { db } from "@/lib/db"
import { katas, solutions } from "@/lib/db/schema"
import { eq } from "drizzle-orm"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: idStr } = await params
    const id = parseInt(idStr)
    const kata = db.select().from(katas).where(eq(katas.id, id)).get()

    if (!kata) {
      return NextResponse.json({ error: "Kata not found" }, { status: 404 })
    }

    const solutionsList = db.select().from(solutions).where(eq(solutions.kataId, id)).all()

    return NextResponse.json({ kata, solutions: solutionsList })
  } catch (error) {
    console.error("GET /api/katas/[id] error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: idStr } = await params
    const id = parseInt(idStr)
    db.delete(katas).where(eq(katas.id, id)).run()
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("DELETE /api/katas/[id] error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
