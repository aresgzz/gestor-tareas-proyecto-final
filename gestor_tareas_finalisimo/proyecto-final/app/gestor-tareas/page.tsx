"use client"

import { useState } from "react"


type Tarea = {
  id: number
  titulo: string
  descripcion: string
}

export default function GestorTareas() {
  
  const [titulo, setTitulo] = useState("")

  
  const [descripcion, setDescripcion] = useState("")

  
  const [tareas, setTareas] = useState<Tarea[]>([])

  
  function anadirTarea() {
    
    if (titulo.trim() === "" || descripcion.trim() === "") {
      return
    }

    
    const nuevaTarea: Tarea = {
      id: Date.now(),
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
    }

    
    setTareas([...tareas, nuevaTarea])

    
    setTitulo("")
    setDescripcion("")
  }

  return (
    <main>
      <h1>Gestor de Tareas</h1>

      <div>
        <h2>Nueva tarea</h2>

        <p>Título</p>
        <input
          type="text"
          placeholder="Escribe el título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <p>Descripción</p>
        <textarea
          placeholder="Escribe la descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <br />
        <button onClick={anadirTarea}>Añadir tarea</button>
      </div>

      <div>
        <h2>Tareas creadas</h2>

        {tareas.length === 0 && <p>No hay tareas todavía.</p>}

        {tareas.map((tarea) => (
          <div key={tarea.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
            <h3>{tarea.titulo}</h3>
            <p>{tarea.descripcion}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
