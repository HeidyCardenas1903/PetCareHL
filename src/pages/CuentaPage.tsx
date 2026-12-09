import { Link, useNavigate } from 'react-router-dom'
import { useSesion } from '../hooks/useSesion'

export function CuentaPage() {
  const { usuario, cerrarSesion } = useSesion()
  const navegar = useNavigate()
  const esProveedor = usuario?.rol === 'proveedor'
  async function salir() {
    navegar('/') // primero se sale de la pantalla privada para que no redirija al login
    await cerrarSesion()
  }
  return (
    <section className="contenido--estrecho" style={{ margin: '0 auto' }}>
      <div className="pagina__intro"><h1>{esProveedor ? 'Mi cuenta profesional' : 'Mi cuenta'}</h1></div>
      <div className="tarjeta tarjeta--lila datos">
        <p className="datos__nombre">{usuario?.nombre}</p>
        <p>{esProveedor ? 'Proveedor' : 'Propietario'}</p>
        <p className="texto-suave">{usuario?.correo}</p>
      </div>
      <div className="acciones">
        {esProveedor ? (
          <>
            <Link to="/proveedor/agenda" className="boton boton--primario">Mi agenda</Link>
            <Link to="/proveedor/catalogo" className="boton boton--secundario">Mi catálogo</Link>
            <Link to="/proveedor/perfil" className="boton boton--secundario">Mi perfil</Link>
          </>
        ) : (
          <>
            <Link to="/servicios" className="boton boton--primario">Buscar servicios</Link>
            <Link to="/propietario/solicitudes" className="boton boton--secundario">Mis solicitudes</Link>
            <Link to="/propietario/mascotas" className="boton boton--secundario">Ver mis mascotas</Link>
            <Link to="/propietario/perfil" className="boton boton--secundario">Volver a mi perfil</Link>
          </>
        )}
        <Link to="/ayuda" className="boton boton--secundario">Ayuda</Link>
        <button type="button" className="boton boton--secundario" onClick={() => void salir()}>Cerrar sesión</button>
      </div>
    </section>
  )
}
