import Link from "next/link"

export default function Home() {
  return (
    <main style={{ textAlign: "center", marginTop: "100px", fontFamily: "Arial, sans-serif" }}>
      <h1>Bienvenido</h1>
      <p>Esta es la página de inicio.</p>
      <Link href="/gestor-tareas">
        <button style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}>
          Ir al Gestor de Tareas
        </button>
      </Link>
    </main>
  )
}
