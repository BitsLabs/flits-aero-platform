export type JobStatus =
  | 'pending'
  | 'confirmed'
  | 'picked_up'
  | 'at_airport'
  | 'airborne'
  | 'landed'
  | 'delivered'
  | 'cancelled'

export type Job = {
  id: string
  tracking_code: string
  status: JobStatus
  origin: string
  destination: string
  client_name: string
  client_email: string
  description: string
  courier_id: string | null
  created_at: string
  updated_at: string
}

export type Courier = {
  id: string
  full_name: string
  email: string
  phone: string
  passport_url: string | null
  available: boolean
  created_at: string
}

export type Milestone = {
  id: string
  job_id: string
  status: JobStatus
  note: string | null
  photo_url: string | null
  location: string | null
  created_at: string
}
