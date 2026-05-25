import { NextRequest, NextResponse } from 'next/server'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (!pathname.startsWith('/admin')) return NextResponse.next()

  const authed = !!req.cookies.get('admin_session')?.value

  if (pathname === '/admin' || pathname === '/admin/') {
    return authed
      ? NextResponse.redirect(new URL('/admin/dashboard', req.url))
      : NextResponse.redirect(new URL('/admin/login', req.url))
  }

  if (!pathname.startsWith('/admin/login') && !authed) {
    return NextResponse.redirect(new URL('/admin/login', req.url))
  }

  if (pathname.startsWith('/admin/login') && authed) {
    return NextResponse.redirect(new URL('/admin/dashboard', req.url))
  }
}

export const config = { matcher: ['/admin', '/admin/:path*'] }
