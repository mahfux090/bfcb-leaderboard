"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Minus, Trash2, Edit3, Trophy, Medal, Award, Search } from "lucide-react"
import type { Participant } from "@/lib/types"
import { updateParticipantPoints, deleteParticipant } from "@/lib/actions"
import { useRouter } from "next/navigation"

interface ParticipantManagementProps {
  participants: Participant[]
}

export function ParticipantManagement({ participants }: ParticipantManagementProps) {
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({})
  const [pointsInputs, setPointsInputs] = useState<Record<string, string>>({})
  const [customAdjustments, setCustomAdjustments] = useState<Record<string, string>>({})
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const setLoading = (id: string, loading: boolean) => {
    setLoadingStates((prev) => ({ ...prev, [id]: loading }))
  }

  const handlePointsChange = async (participantId: string, change: number) => {
    setLoading(participantId, true)
    try {
      const participant = participants.find((p) => p.id === participantId)
      if (participant) {
        const newPoints = participant.points + change
        await updateParticipantPoints(participantId, newPoints)
        router.refresh()
      }
    } catch (error) {
      console.error("Error updating points:", error)
    } finally {
      setLoading(participantId, false)
    }
  }

  const handleSetPoints = async (participantId: string) => {
    const inputValue = pointsInputs[participantId]
    if (!inputValue) return

    setLoading(participantId, true)
    try {
      const newPoints = Number.parseInt(inputValue) || 0
      await updateParticipantPoints(participantId, newPoints)
      setPointsInputs((prev) => ({ ...prev, [participantId]: "" }))
      router.refresh()
    } catch (error) {
      console.error("Error setting points:", error)
    } finally {
      setLoading(participantId, false)
    }
  }

  const handleDelete = async (participantId: string) => {
    if (!confirm("Are you sure you want to delete this participant?")) return

    setLoading(participantId, true)
    try {
      await deleteParticipant(participantId)
      router.refresh()
    } catch (error) {
      console.error("Error deleting participant:", error)
    } finally {
      setLoading(participantId, false)
    }
  }

  const handleCustomAdjustment = async (participantId: string, isAdd: boolean) => {
    const customAmount = customAdjustments[participantId]
    if (!customAmount) return

    const amount = Number.parseInt(customAmount) || 0
    if (amount <= 0) return

    const change = isAdd ? amount : -amount
    await handlePointsChange(participantId, change)
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-4 w-4 text-yellow-500" />
    if (rank === 2) return <Medal className="h-4 w-4 text-gray-400" />
    if (rank === 3) return <Award className="h-4 w-4 text-amber-600" />
    return null
  }

  const getRankStyling = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200"
    if (rank === 2) return "bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200"
    if (rank === 3) return "bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200"
    return "bg-background border-border"
  }

  const filteredParticipants = participants.filter((participant) =>
    participant.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <Card className="bg-card border-border shadow-lg">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b border-border">
        <CardTitle className="text-xl font-bold text-card-foreground flex items-center gap-2">
          <Edit3 className="h-5 w-5 text-secondary" />
          Manage Predictors
        </CardTitle>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search predictors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background/50 border-border"
          />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {filteredParticipants.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <Edit3 className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-lg">
              {searchQuery ? "No predictors found matching your search" : "No predictors found yet"}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {searchQuery ? "Try a different search term" : "Add some predictors to start tracking predictions"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredParticipants.map((participant) => {
              const originalRank = participants.findIndex((p) => p.id === participant.id) + 1
              const isLoading = loadingStates[participant.id]
              const rankIcon = getRankIcon(originalRank)
              const rankStyling = getRankStyling(originalRank)

              return (
                <div
                  key={participant.id}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${rankStyling}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={originalRank <= 3 ? "default" : "outline"}
                        className={`min-w-[50px] justify-center font-bold ${
                          originalRank === 1
                            ? "bg-yellow-500 text-white"
                            : originalRank === 2
                              ? "bg-gray-400 text-white"
                              : originalRank === 3
                                ? "bg-amber-600 text-white"
                                : ""
                        }`}
                      >
                        #{originalRank}
                      </Badge>
                      {rankIcon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">{participant.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Current:{" "}
                        <span className={`font-medium ${participant.points < 0 ? "text-red-600" : "text-primary"}`}>
                          {participant.points.toLocaleString()}
                        </span>{" "}
                        prediction points
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
                      <span className="text-xs text-muted-foreground px-2">Quick:</span>
                      {[-3, -2, -1, 1, 2, 3].map((change) => (
                        <Button
                          key={change}
                          size="sm"
                          variant="ghost"
                          onClick={() => handlePointsChange(participant.id, change)}
                          disabled={isLoading}
                          className={`h-7 w-7 p-0 text-xs font-medium ${
                            change > 0
                              ? "text-green-600 hover:bg-green-50 hover:text-green-700"
                              : "text-red-600 hover:bg-red-50 hover:text-red-700"
                          }`}
                        >
                          {change > 0 ? `+${change}` : change}
                        </Button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handlePointsChange(participant.id, -10)}
                        disabled={isLoading}
                        className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-xs text-muted-foreground px-1">10</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handlePointsChange(participant.id, 10)}
                        disabled={isLoading}
                        className="h-8 w-8 p-0 text-green-600 hover:bg-green-50"
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleCustomAdjustment(participant.id, false)}
                        disabled={isLoading || !customAdjustments[participant.id]}
                        className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <Input
                        type="number"
                        placeholder="Amount"
                        value={customAdjustments[participant.id] || ""}
                        onChange={(e) =>
                          setCustomAdjustments((prev) => ({
                            ...prev,
                            [participant.id]: e.target.value,
                          }))
                        }
                        className="w-20 h-8 text-xs text-center"
                        min="1"
                      />
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleCustomAdjustment(participant.id, true)}
                        disabled={isLoading || !customAdjustments[participant.id]}
                        className="h-8 w-8 p-0 text-green-600 hover:bg-green-50"
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-1">
                      <Input
                        type="number"
                        placeholder="Set points"
                        value={pointsInputs[participant.id] || ""}
                        onChange={(e) =>
                          setPointsInputs((prev) => ({
                            ...prev,
                            [participant.id]: e.target.value,
                          }))
                        }
                        className="w-24 h-8 text-sm"
                      />
                      <Button
                        size="sm"
                        onClick={() => handleSetPoints(participant.id)}
                        disabled={isLoading || !pointsInputs[participant.id]}
                        className="h-8 px-3 text-xs bg-primary hover:bg-primary/90"
                      >
                        Set
                      </Button>
                    </div>

                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(participant.id)}
                      disabled={isLoading}
                      className="h-8 w-8 p-0 ml-2"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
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
