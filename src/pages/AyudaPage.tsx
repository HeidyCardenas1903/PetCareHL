import { Link } from 'react-router-dom'

export function AyudaPage() {
  return (
    <section>
      <div className="pagina__intro">
        <h1>Ayuda con PetCare</h1>
        <p className="texto-suave">Elige la tarea que quieres realizar.</p>
      </div>
      <div className="rejilla">
        <article className="tarjeta tarjeta--lila formulario">
          <h2>Para propietarios</h2>
          <p>Busca por especie, consulta los servicios y solicita una reserva.</p>
          <Link to="/servicios" className="boton boton--primario boton--pequeno">Explorar servicios</Link>
        </article>
        <article className="tarjeta tarjeta--lila formulario">
          <h2>Para proveedores</h2>
          <p>Publica tus servicios y confirma o rechaza cada solicitud.</p>
          <Link to="/login?rol=proveedor" className="boton boton--primario boton--pequeno">Acceso profesional</Link>
        </article>
      </div>
      <div className="acciones">
        <Link to="/" className="boton boton--secundario">Volver al inicio</Link>
      </div>
    </section>
  )
}
