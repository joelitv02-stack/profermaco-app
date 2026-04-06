import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;

  // Simulamos una validación simple
  if (email === "joel@profermaco.com" && password === "admin123") {
    return NextResponse.json({
      success: true,
      token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.joel_token_simulado",
      user: { name: "Joel Engineer", role: "Analista" }
    });
  }

  return NextResponse.json(
    { success: false, message: "Credenciales incorrectas" },
    { status: 401 }
  );
}