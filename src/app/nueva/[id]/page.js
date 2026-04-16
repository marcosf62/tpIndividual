import Link from 'next/link'
import React from 'react'
import { notFound } from 'next/navigation'


export default async function page({params}) {

    const { id } = await params    

    const datos = {
    "fecha-nacimiento": {
      title: "Fecha de Nacimiento",
      content: "28/10/1992"
    },
    "direccion": {
      title: "Dirección",
      content: "Rio Cuarto, Córdoba"
    },
    "experiencia": {
      title: "Experiencia",
      content: "Electricista y estudiante de programación"
    },
    "contacto": {
      title: "Contacto",
      content: "m.funes@itecriocuarto.com"
    },
    "redes": {
      title: "Redes",
      content: "GitHub: https://github.com/marcosf62"
    }
  }

  const dato = datos[id]

  if (!dato) return notFound()


  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black p-6">
      
      <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-8 space-y-6">
        
        <h1 className="text-3xl font-bold text-zinc-800 dark:text-zinc-100">
          {dato.title}
        </h1>

        <p className="text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {dato.content}
        </p>

      </div>

    </div>
  )
}
