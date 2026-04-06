import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // 1. Leemos los Headers para buscar el Token
  const authHeader = request.headers.get('Authorization');

  // 2. Verificamos si existe y si empieza con "Bearer "
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ message: "No autorizado" }, { status: 401 });
  }

  // 3. Si el token está ahí, devolvemos productos de ferretería
  const productos = [
    { id: 1, nombre: "Martillo Galponero", precio: 12.50, stock: 20 },
    { id: 2, nombre: "Taladro Inalámbrico", precio: 85.00, stock: 5 },
    { id: 3, nombre: "Juego de Destornilladores", precio: 15.99, stock: 50 },
  ];

  return NextResponse.json(productos);
}