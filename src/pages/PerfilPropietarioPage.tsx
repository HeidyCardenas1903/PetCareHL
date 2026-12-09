import { Link, useNavigate } from 'react-router-dom'
import { useMascotas } from '../hooks/useMascotas'
import { useSesion } from '../hooks/useSesion'
import { NOMBRE_ESPECIE } from '../types/mascota'

export function PerfilPropietarioPage() {
  const { usuario, cerrarSesion } = useSesion()
  const { mascotas } = useMascotas(usuario?.id ?? '')
  const navegar = useNavigate()
  async function salir() {
    navegar('/') // primero se sale de la pantalla privada para que no redirija al login
    await cerrarSesion()
  }
  return (
    <section className="contenido--estrecho" style={{ margin: '0 auto' }}>
      <div className="pagina__intro">
        <h1>Perfil de propietario</h1>
        <p className="texto-suave">Administra tus datos y los cuidados de tus mascotas.</p>
      </div>
      <div className="tarjeta tarjeta--lila datos"><p className="datos__nombre">{usuario?.nombre}</p><p>{usuario?.correo}</p></div>
      <div className="tarjeta tarjeta--lila datos" style={{ marginTop: 16 }}>
        <h2>Mis mascotas</h2>
        {mascotas.length === 0 ? <p>Aún no has registrado mascotas.</p> : <p>{mascotas.map((m) => `${m.nombre} ${NOMBRE_ESPECIE[m.especie]}`).join(' / ')}</p>}
      </div>
      <div className="acciones">
        <Link to="/propietario/mascotas" className="boton boton--primario">Ver mis mascotas</Link>
        <Link to="/propietario/solicitudes" className="boton boton--secundario">Mis solicitudes</Link>
        <button type="button" className="boton boton--secundario" onClick={() => void salir()}>Cerrar sesión</button>
      </div>
    </section>
  )
}
