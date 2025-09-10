import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award } from "lucide-react"
import type { Participant } from "@/lib/types"

interface LeaderboardTableProps {
  participants: Participant[]
}

export function LeaderboardTable({ participants }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return null
    }
  }

  const getRankBadge = (rank: number) => {
    if (rank <= 3) {
      return (
        <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
          Top {rank}
        </Badge>
      )
    }
    return null
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-card-foreground flex items-center gap-2">
          <Trophy className="h-6 w-6 text-secondary" />
          Current Rankings
        </CardTitle>
      </CardHeader>
      <CardContent>
        {participants.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No participants found.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {participants.map((participant, index) => {
              const rank = index + 1
              return (
                <div
                  key={participant.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-colors hover:bg-accent/50 ${
                    rank <= 3 ? "bg-accent/20 border-secondary/30" : "bg-background border-border"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 min-w-[60px]">
                      {getRankIcon(rank)}
                      <span className="text-2xl font-bold text-foreground">#{rank}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{participant.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Joined{" "}
                        {new Date(participant.created_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getRankBadge(rank)}
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{participant.points.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">points</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
