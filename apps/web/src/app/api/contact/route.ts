import { NextResponse } from 'next/server'
import { appendRow, isSheetsConfigured } from '@/lib/sheets'

export async function POST(request: Request) {
  const body = await request.json()
  const { name, email, subject, message, projectType, budget } = body

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const row = [
    new Date().toISOString(),
    name,
    email,
    subject ?? '',
    projectType ?? '',
    budget ?? '',
    message,
    'new',
  ]

  if (isSheetsConfigured()) {
    await appendRow('form_submissions', row)
  }

  // Optional: send email via Resend if configured
  if (process.env.RESEND_API_KEY) {
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: process.env.RESEND_TO_EMAIL!,
      replyTo: email,
      subject: `New contact from ${name}: ${subject ?? 'Portfolio inquiry'}`,
      text: `Name: ${name}\nEmail: ${email}\nType: ${projectType}\nBudget: ${budget}\n\n${message}`,
    })
  }

  return NextResponse.json({ success: true })
}
