import { NextResponse } from 'next/server'
import { writeClient } from '@/lib/sanity/client'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  const body = await request.json()
  const { name, email, subject, message, projectType, budget } = body

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // Save to Sanity
  await writeClient.create({
    _type: 'formSubmission',
    name,
    email,
    subject,
    message,
    projectType,
    budget,
    status: 'new',
    submittedAt: new Date().toISOString(),
  })

  // Send email notification
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: process.env.RESEND_TO_EMAIL!,
    replyTo: email,
    subject: `New contact: ${subject ?? 'Portfolio inquiry'} from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType ?? 'N/A'}\nBudget: ${budget ?? 'N/A'}\n\n${message}`,
  })

  return NextResponse.json({ success: true })
}
