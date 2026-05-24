"use client"

import Link from "next/link"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Kata } from "@/lib/db/schema"

interface KataCardProps {
  kata: Kata
  solutionCount?: number
}

export function KataCard({ kata, solutionCount = 0 }: KataCardProps) {
  const difficultyColor = {
    easy: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    hard: "bg-red-100 text-red-800",
  }[kata.difficulty] || "bg-gray-100 text-gray-800"

  return (
    <Link href={`/katas/${kata.id}`}>
      <Card className="cursor-pointer transition-shadow hover:shadow-lg">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg">{kata.title}</CardTitle>
              <CardDescription className="mt-1">{kata.category}</CardDescription>
            </div>
            <Badge variant="outline" className={difficultyColor}>
              {kata.difficulty}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2">{kata.description}</p>
          <p className="mt-4 text-xs text-muted-foreground">Solutions: {solutionCount}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
