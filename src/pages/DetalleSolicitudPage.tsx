import { Link, useParams } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { TarjetaSolicitud } from '../components/reservas/TarjetaSolicitud'
import { useReserva } from '../hooks/useReserva'
import { useSesion } from '../hooks/useSesion'

export function DetalleSolicitudPage() {
  const { id = '' } = useParams()
  const { usuario } = useSesion()
  const { reserva, cargando } = useReserva(id)
  if (cargando) return <p className="texto-suave">Cargando…</p>
  if (!reserva || reserva.propietarioId !== usuario?.id) {
    return <EstadoVacio titulo="No encontramos esa solicitud" texto="Revisa tus solicitudes."><Link to="/propietario/solicitudes" className="boton boton--primario">Mis solicitudes</Link></EstadoVacio>
  }
  return (
    <section className="contenido--estrecho" style={{ margin: '0 auto' }}>
      <div className="pagina__intro">
        <h1>Mis solicitudes</h1>
        <p className="texto-suave">Respuesta del proveedor.</p>
      </div>
      <ul className="lista"><TarjetaSolicitud reserva={reserva} /></ul>
      <div className="acciones">
        <Link to="/servicios" className="boton boton--primario">Buscar servicios</Link>
        <Link to="/propietario/solicitudes" className="boton boton--secundario">Todas mis solicitudes</Link>
        <Link to="/propietario/cuenta" className="boton boton--secundario">Mi cuenta</Link>
      </div>
    </section>
  )
}
