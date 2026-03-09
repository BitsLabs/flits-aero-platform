import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const message = body?.message

  if (!message) return NextResponse.json({ ok: true })

  const text = message?.text || ''
  const chatId = message?.chat?.id

  console.log(`Telegram message from ${chatId}: ${text}`)

  // TODO: Handle courier accept/decline logic here

  return NextResponse.json({ ok: true })
}
