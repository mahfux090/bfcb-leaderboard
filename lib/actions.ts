"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import type { ParticipantInput } from "@/lib/types"

export async function addParticipant(input: ParticipantInput) {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("participants")
      .insert({
        name: input.name,
        points: input.points,
      })
      .select()
      .single()

    if (error) {
      console.error("Error adding participant:", error)
      return { error: "Failed to add participant. Please try again." }
    }

    revalidatePath("/admin")
    revalidatePath("/")
    return { data, error: null }
  } catch (error) {
    console.error("Unexpected error:", error)
    return { error: "An unexpected error occurred." }
  }
}

export async function updateParticipantPoints(participantId: string, newPoints: number) {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("participants")
      .update({
        points: newPoints,
        updated_at: new Date().toISOString(),
      })
      .eq("id", participantId)
      .select()
      .single()

    if (error) {
      console.error("Error updating participant points:", error)
      throw new Error("Failed to update participant points")
    }

    revalidatePath("/admin")
    revalidatePath("/")
    return { data, error: null }
  } catch (error) {
    console.error("Unexpected error:", error)
    throw error
  }
}

export async function deleteParticipant(participantId: string) {
  try {
    const supabase = await createClient()

    const { error } = await supabase.from("participants").delete().eq("id", participantId)

    if (error) {
      console.error("Error deleting participant:", error)
      throw new Error("Failed to delete participant")
    }

    revalidatePath("/admin")
    revalidatePath("/")
    return { error: null }
  } catch (error) {
    console.error("Unexpected error:", error)
    throw error
  }
}
