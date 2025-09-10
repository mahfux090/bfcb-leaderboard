import { Trophy, Users, Award } from "lucide-react"

export function LeaderboardHeader() {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Trophy className="h-8 w-8 text-secondary" />
        <h1 className="text-4xl font-bold text-foreground text-balance">BFCB Asia Cup Prediction Leaderboard</h1>
        <Trophy className="h-8 w-8 text-secondary" />
      </div>
      <p className="text-lg text-foreground/70 text-pretty max-w-2xl mx-auto">
        Track prediction accuracy and rankings for the Asia Cup cricket tournament. Top predictors earn points for
        correct match predictions and tournament outcomes.
      </p>
      <div className="flex items-center justify-center gap-6 mt-6">
        <div className="flex items-center gap-2 text-sm text-foreground/60">
          <Users className="h-4 w-4" />
          <span>Active Predictors</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-foreground/60">
          <Award className="h-4 w-4" />
          <span>Prediction Based Ranking</span>
        </div>
      </div>
    </div>
  )
}
