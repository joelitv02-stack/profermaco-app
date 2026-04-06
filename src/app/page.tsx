export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold text-blue-600">
        Prueba Técnica: Profermaco
      </h1>
      <p className="mt-4 text-xl">
        Bienvenido, Joel. El entorno está listo.
      </p>
      <button className="mt-8 bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800">
        Ir al Login
      </button>
    </main>
  );
}