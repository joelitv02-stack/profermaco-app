"use client";
import { useState } from 'react';
import Cookies from 'js-cookie'; // <-- Importamos la librería
import { useRouter } from 'next/navigation'; // <-- Para redirigir al usuario

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter(); // Inicializamos el router

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      headers: { 'Content-Type': 'application/json' }
    });

    const data = await res.json();
    
    if (data.success) {
      // 1. GUARDAMOS EL TOKEN EN UNA COOKIE (Dura 1 día)
      Cookies.set('token_profermaco', data.token, { expires: 1 });
      
      alert("Token guardado en Cookie. ¡Ya eres un usuario autenticado!");
      
      // 2. REDIRIGIMOS AL HOME (O a los productos)
      router.push('/'); 
    } else {
      alert("Error: " + data.message);
    }
  };

  // ... (el resto del return queda igual que antes)
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="p-10 bg-white rounded-lg shadow-xl">
        <h2 className="text-2xl font-bold mb-5 text-gray-800">Profermaco Login</h2>
        <input 
          type="email" 
          placeholder="Email" 
          className="w-full p-2 mb-4 border rounded text-black" // Agregué text-black por si no se ve
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password" 
          className="w-full p-2 mb-4 border rounded text-black"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Entrar
        </button>
      </form>
    </div>
  );
}