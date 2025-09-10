import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin-header"
import { AddParticipantForm } from "@/components/add-participant-form"
import { ParticipantManagement } from "@/components/participant-management"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    redirect("/auth/login")
  }

  // Fetch all participants for management
  const { data: participants, error } = await supabase
    .from("participants")
    .select("*")
    .order("points", { ascending: false })
    .order("name", { ascending: true })

  if (error) {
    console.error("Error fetching participants:", error)
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Error Loading Admin Dashboard</h1>
          <p className="text-muted-foreground">Unable to load participant data. Please try again later.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <AdminHeader />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <AddParticipantForm />
          </div>
          <div className="lg:col-span-2">
            <ParticipantManagement participants={participants || []} />
          </div>
        </div>
      </div>
    </div>
  )
}
