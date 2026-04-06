import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // 1. Intentamos obtener el token de las cookies
  const token = request.cookies.get('token_profermaco')?.value

  // 2. Definimos qué rutas queremos proteger (ej: el home o productos)
  // Pero permitimos que el usuario siempre vea el /login
  const isLoginPage = request.nextUrl.pathname === '/login'

  // 3. LOGICA DE PROTECCIÓN:
  // Si NO hay token y el usuario NO está en el login, lo mandamos al login
  if (!token && !isLoginPage) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // 4. Si hay token y el usuario intenta ir al login, lo mandamos al inicio
  if (token && isLoginPage) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

// Aquí le decimos al guardia qué puertas debe vigilar
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}