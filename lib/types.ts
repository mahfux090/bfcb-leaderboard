export interface Participant {
  id: string
  name: string
  points: number
  created_at: string
  updated_at: string
}

export interface ParticipantInput {
  name: string
  points: number
}
