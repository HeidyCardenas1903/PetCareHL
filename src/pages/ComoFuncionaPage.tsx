import { Link } from 'react-router-dom'

const PASOS = [
  { titulo: '1. Explora', texto: 'Busca por especie y compara veterinarios, peluquerías y guarderías.' },
  { titulo: '2. Solicita', texto: 'Elige el servicio, tu mascota y una franja disponible. El proveedor revisa la solicitud.' },
  { titulo: '3. Sigue el estado', texto: 'Consulta en «Mis solicitudes» si tu reserva está pendiente, confirmada o rechazada.' },
]

export function ComoFuncionaPage() {
  return (
    <section>
      <div className="pagina__intro">
        <p className="sobretitulo">Cómo funciona</p>
        <h1>Cuidar mejor, en tres pasos</h1>
      </div>
      <div className="rejilla">
        {PASOS.map((p) => (
          <article key={p.titulo} className="tarjeta tarjeta--lila formulario">
            <h2>{p.titulo}</h2>
            <p>{p.texto}</p>
          </article>
        ))}
      </div>
      <div className="acciones">
        <Link to="/servicios" className="boton boton--primario">Explorar servicios</Link>
      </div>
    </section>
  )
}
