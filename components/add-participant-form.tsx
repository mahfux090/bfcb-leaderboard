"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UserPlus, Users } from "lucide-react"
import { addParticipant } from "@/lib/actions"
import { useRouter } from "next/navigation"

export function AddParticipantForm() {
  const [name, setName] = useState("")
  const [points, setPoints] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const pointsNumber = Number.parseInt(points) || 0
      const result = await addParticipant({ name: name.trim(), points: pointsNumber })

      if (result.error) {
        setError(result.error)
      } else {
        setName("")
        setPoints("")
        router.refresh()
      }
    } catch (err) {
      setError("An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="bg-card border-border shadow-lg">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b border-border">
        <CardTitle className="text-xl font-bold text-card-foreground flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <UserPlus className="h-5 w-5 text-primary" />
          </div>
          Add New Predictor
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="name" className="text-sm font-medium text-foreground">
              Predictor Name
            </Label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="name"
                type="text"
                placeholder="Enter predictor name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-input border-border pl-10 h-11 focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          <div className="space-y-3">
            <Label htmlFor="points" className="text-sm font-medium text-foreground">
              Initial Prediction Points
            </Label>
            <Input
              id="points"
              type="number"
              placeholder="0"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              min="0"
              className="bg-input border-border h-11 focus:ring-2 focus:ring-primary/20"
            />
            <p className="text-xs text-muted-foreground">Leave empty to start with 0 points</p>
          </div>
          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm text-destructive font-medium">{error}</p>
            </div>
          )}
          <Button
            type="submit"
            className="w-full h-11 bg-primary hover:bg-primary/90 font-medium"
            disabled={isLoading || !name.trim()}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Adding Predictor...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                Add Predictor
              </div>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
