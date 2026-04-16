import Link from "next/link"

export default function NotasLayout({ children }) {

  const categorias = [
    { id: 1, title: "Fecha Nacimiento"},
    { id: 2, title: "Direccion"},
    { id: 3, title: "Experiencia"},
    { id: 4, title: "Contacto"},
    { id: 5, title: "Redes"},
    
  ]

  return (
    <div className="flex min-h-screen bg-zinc-900">
      <aside className="w-72 py-8 px-6 border-r border-zinc-700">
        <div className="space-y-6 mt-8">
          {categorias.map((categoria, index) => (
            <div className="border-b pb-6 border-zinc-700" key={index}>
              <h3 className="text-2xl font-semibold">
                <Link href={`/nueva/${categoria.title.toLowerCase().replace(/\s+/g, "-")}`}> {categoria.title} </Link>
              </h3>
            </div>
          ))}
        </div>
      </aside>

      {children}
      
    </div>
  )
}