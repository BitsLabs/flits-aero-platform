import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { origin, destination, client_name, client_email, description } = body

  // TODO: 
  // 1. Insert job into Supabase
  // 2. Post to Telegram courier group
  // 3. Return tracking code to client

  console.log('New job request:', { origin, destination, client_name })

  return NextResponse.json({ 
    success: true, 
    tracking_code: 'FLITS-XXXX' // will be generated from Supabase
  })
}
