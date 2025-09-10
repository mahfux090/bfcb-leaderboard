import { createClient } from "@/lib/supabase/server"
import { LeaderboardHeader } from "@/components/leaderboard-header"
import { LeaderboardTable } from "@/components/leaderboard-table"

export default async function HomePage() {
  const supabase = await createClient()

  // Fetch participants ordered by points (highest first)
  const { data: participants, error } = await supabase
    .from("participants")
    .select("*")
    .order("points", { ascending: false })
    .order("name", { ascending: true }) // Secondary sort by name for ties

  if (error) {
    console.error("Error fetching participants:", error)
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Error Loading Leaderboard</h1>
          <p className="text-muted-foreground">Unable to load participant data. Please try again later.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <LeaderboardHeader />
        <LeaderboardTable participants={participants || []} />
      </div>
    </div>
  )
}
