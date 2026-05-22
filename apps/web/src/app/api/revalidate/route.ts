import { revalidatePath } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'

// Sanity webhook calls this to trigger ISR on content changes
export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret')

  if (secret !== process.env.SANITY_REVALIDATION_SECRET) {
    return NextResponse.json({ error: 'Invalid secret' }, { status: 401 })
  }

  const body = await request.json()
  const type = body?._type as string | undefined

  const pathMap: Record<string, string[]> = {
    homePage: ['/'],
    aboutPage: ['/about'],
    contactPage: ['/contact'],
    caseStudy: ['/work', '/'],
    blogPost: ['/blog'],
    testimonial: ['/', '/about'],
    service: ['/', '/services'],
    siteSettings: ['/'],
  }

  const paths: string[] = (type ? pathMap[type] : null) ?? ['/']
  paths.forEach((path) => revalidatePath(path))

  return NextResponse.json({ revalidated: true, paths })
}
