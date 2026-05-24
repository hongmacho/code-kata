import { db } from "@/lib/db"
import { katas, solutions } from "@/lib/db/schema"
import { eq, like, or } from "drizzle-orm"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get("category")
    const difficulty = searchParams.get("difficulty")
    const search = searchParams.get("search")

    let query: any = db.select().from(katas)

    if (category) {
      query = query.where(eq(katas.category, category))
    }

    if (difficulty) {
      query = query.where(eq(katas.difficulty, difficulty))
    }

    if (search) {
      query = query.where(
        or(
          like(katas.title, `%${search}%`),
          like(katas.description, `%${search}%`)
        )
      )
    }

    const results = query.all()
    return NextResponse.json(results)
  } catch (error) {
    console.error("GET /api/katas error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, description, category, difficulty } = await request.json()

    if (!title || !description || !category || !difficulty) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = db
      .insert(katas)
      .values({
        title,
        description,
        category,
        difficulty,
      })
      .returning()
      .get()

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error("POST /api/katas error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
