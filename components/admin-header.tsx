"use client"

import { Settings, Trophy, LogOut } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function AdminHeader() {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Settings className="h-8 w-8 text-secondary" />
          <div>
            <h1 className="text-4xl font-bold text-foreground">BFCB Admin Dashboard</h1>
            <p className="text-lg text-muted-foreground">Manage predictors and update prediction points</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/">
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <Trophy className="h-4 w-4" />
              View Leaderboard
            </Button>
          </Link>
          <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2 bg-transparent">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  )
}
