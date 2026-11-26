import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SELLER_PATHS = [
  '/dashboard',
  '/inventory',
  '/orders',
  '/Pricing_Requests',
  '/sales',
  '/dues',
  '/finance',
];

const BUYER_PATHS = [
  '/client',
  '/workshops',
  '/garage',
  '/my-orders',
  '/rfq',
  '/checkout',
  '/favorites',
  '/account',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('ghyar_token')?.value;
  const role = request.cookies.get('ghyar_role')?.value;
  
  const isSellerRoute = SELLER_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );
  const isBuyerRoute = BUYER_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );

  // 1. منع غير المسجلين من دخول المسارات المحمية
  if ((isSellerRoute || isBuyerRoute) && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. منع العميل أو الورشة من دخول لوحة التاجر
  if (isSellerRoute && role && role !== 'seller') {
    const target = role === 'workshop' ? '/workshops' : '/client';
    return NextResponse.redirect(new URL(target, request.url));
  }

  // 3. منع العميل من دخول بوابة الورش والعكس
  if (pathname.startsWith('/workshops') && role === 'customer') {
    return NextResponse.redirect(new URL('/client', request.url));
  }
  if (pathname.startsWith('/client') && role === 'workshop') {
    return NextResponse.redirect(new URL('/workshops', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};