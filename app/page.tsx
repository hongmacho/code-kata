import Link from "next/link"
import { db } from "@/lib/db"
import { katas, solutions } from "@/lib/db/schema"
import { Button } from "@/components/ui/button"
import { StatsGrid } from "@/components/StatsGrid"

export default async function Home() {
  const allKatas = db.select().from(katas).all()
  const allSolutions = db.select().from(solutions).all()

  const byCategory: Record<string, number> = {}
  for (const kata of allKatas) {
    byCategory[kata.category] = (byCategory[kata.category] || 0) + 1
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Code Kata</h1>
          <p className="text-muted-foreground">코딩 연습 문제 컬렉션 + 풀이 기록</p>
        </div>

        <StatsGrid
          totalKatas={allKatas.length}
          totalSolutions={allSolutions.length}
          byCategory={byCategory}
        />

        <div className="mt-8 flex gap-4">
          <Link href="/katas">
            <Button variant="default">View All Katas</Button>
          </Link>
          <Link href="/katas/new">
            <Button variant="outline">Add New Kata</Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
