import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black font-sans px-4">

      <main className="w-full max-w-3xl bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-10 text-center space-y-8">

        {/* TÍTULO */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            Hola mundo 👋
          </h1>

          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Trabajo Práctico Individual - Next.js
          </p>
        </div>

        {/* DESCRIPCIÓN */}
        <div className="text-zinc-700 dark:text-zinc-300 space-y-2">
          <p>
            Este proyecto simula un CV interactivo con rutas dinámicas y navegación.
          </p>
        </div>

        {/* BOTONES */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">

          <Link
            href="/nueva"
            className="px-5 py-3 rounded-xl bg-black text-white dark:bg-white dark:text-black hover:scale-105 transition"
          >
            Ver CV
          </Link>

          <Link
            href="/notes"
            className="px-5 py-3 rounded-xl border border-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            Ver Notas
          </Link>

          <Link
            href="/about"
            className="px-5 py-3 rounded-xl border border-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            About
          </Link>

        </div>

      </main>

    </div>
  );
}