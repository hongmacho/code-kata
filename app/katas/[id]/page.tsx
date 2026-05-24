"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { SolutionForm } from "@/components/SolutionForm"
import type { Kata, Solution } from "@/lib/db/schema"

interface KataDetailData {
  kata: Kata
  solutions: Solution[]
}

export default function KataDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [data, setData] = useState<KataDetailData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadKata = async () => {
      try {
        const res = await fetch(`/api/katas/${params.id}`)
        if (res.ok) {
          const kataData = await res.json()
          setData(kataData)
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadKata()
  }, [params.id])

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this kata?")) return

    try {
      const res = await fetch(`/api/katas/${params.id}`, { method: "DELETE" })
      if (res.ok) {
        router.push("/katas")
      }
    } catch (error) {
      alert("Failed to delete kata")
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="container mx-auto py-8">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </main>
    )
  }

  if (!data) {
    return (
      <main className="min-h-screen bg-background">
        <div className="container mx-auto py-8">
          <p className="text-muted-foreground">Kata not found</p>
          <Link href="/katas">
            <Button className="mt-4">Back to Katas</Button>
          </Link>
        </div>
      </main>
    )
  }

  const { kata, solutions } = data

  const difficultyColor = {
    easy: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    hard: "bg-red-100 text-red-800",
  }[kata.difficulty] || "bg-gray-100 text-gray-800"

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <Link href="/katas">
          <Button variant="outline" className="mb-6">
            ← Back to Katas
          </Button>
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl">{kata.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-2">
                      {kata.category}
                    </p>
                  </div>
                  <Badge variant="outline" className={difficultyColor}>
                    {kata.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground whitespace-pre-wrap">
                  {kata.description}
                </p>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  className="mt-6"
                >
                  Delete Kata
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Solutions ({solutions.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {solutions.length === 0 ? (
                  <p className="text-muted-foreground">No solutions yet</p>
                ) : (
                  <div className="space-y-4">
                    {solutions.map((solution) => (
                      <Card key={solution.id} className="bg-muted">
                        <CardHeader className="pb-2">
                          <div className="flex items-center gap-2">
                            <Badge>{solution.language}</Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(solution.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                            <code>{solution.code}</code>
                          </pre>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <SolutionForm kataId={kata.id} />
          </div>
        </div>
      </div>
    </main>
  )
}
