"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { KataCard } from "@/components/KataCard"
import type { Kata } from "@/lib/db/schema"

const CATEGORIES = ["Array", "String", "Math", "Algorithm", "Data Structure", "Other"]
const DIFFICULTIES = ["easy", "medium", "hard"]

export default function KatasPage() {
  const [katas, setKatas] = useState<Kata[]>([])
  const [filtered, setFiltered] = useState<Kata[]>([])
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")
  const [difficulty, setDifficulty] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadKatas = async () => {
      setIsLoading(true)
      try {
        const params = new URLSearchParams()
        if (search) params.append("search", search)
        if (category) params.append("category", category)
        if (difficulty) params.append("difficulty", difficulty)

        const res = await fetch(`/api/katas?${params}`)
        const data = await res.json()
        setKatas(data)
        setFiltered(data)
      } finally {
        setIsLoading(false)
      }
    }

    const timeout = setTimeout(loadKatas, 300)
    return () => clearTimeout(timeout)
  }, [search, category, difficulty])

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Kata Problems</h1>
          <Link href="/katas/new">
            <Button>Add New Kata</Button>
          </Link>
        </div>

        <div className="mb-8 space-y-4">
          <Input
            placeholder="Search katas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </Select>

            <Select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              <option value="">All Difficulties</option>
              {DIFFICULTIES.map((diff) => (
                <option key={diff} value={diff}>
                  {diff.charAt(0).toUpperCase() + diff.slice(1)}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">No katas found</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((kata) => (
              <KataCard key={kata.id} kata={kata} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
