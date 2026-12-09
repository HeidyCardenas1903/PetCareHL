import { Link } from 'react-router-dom'

export function InicioPage() {
  return (
    <section className="inicio">
      <img className="inicio__logo" src="/img/logo-petcare.png" alt="PetCare" />
      <h1>Elige cómo continuar</h1>
      <p className="texto-suave">Encuentra cuidados para tu mascota o publica tus servicios.</p>
      <div className="inicio__acciones">
        <Link to="/registro" className="boton boton--primario">Crear una cuenta</Link>
        <Link to="/login" className="boton boton--secundario">Iniciar sesión</Link>
        <Link to="/login?rol=proveedor" className="boton boton--secundario">Acceso profesional</Link>
        <Link to="/servicios" className="boton boton--secundario">Explorar servicios</Link>
        <Link to="/ayuda" className="boton boton--secundario">Ayuda</Link>
      </div>
    </section>
  )
}
