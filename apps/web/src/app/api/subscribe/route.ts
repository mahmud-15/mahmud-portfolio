import { NextResponse } from 'next/server'
import { writeClient } from '@/lib/sanity/client'

export async function POST(request: Request) {
  const { email, source } = await request.json()

  if (!email) {
    return NextResponse.json({ error: 'Email required' }, { status: 400 })
  }

  const existing = await writeClient.fetch(
    `*[_type == "newsletterSubscriber" && email == $email][0]._id`,
    { email }
  )

  if (existing) {
    return NextResponse.json({ success: true, alreadySubscribed: true })
  }

  await writeClient.create({
    _type: 'newsletterSubscriber',
    email,
    source: source ?? 'website',
    subscribedAt: new Date().toISOString(),
    unsubscribed: false,
  })

  return NextResponse.json({ success: true })
}
