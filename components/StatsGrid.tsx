"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

interface StatsGridProps {
  totalKatas: number
  totalSolutions: number
  byCategory: Record<string, number>
}

export function StatsGrid({ totalKatas, totalSolutions, byCategory }: StatsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Katas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalKatas}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Solutions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalSolutions}</div>
        </CardContent>
      </Card>

      {Object.entries(byCategory).map(([category, count]) => (
        <Card key={category}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground capitalize">{category}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{count}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
