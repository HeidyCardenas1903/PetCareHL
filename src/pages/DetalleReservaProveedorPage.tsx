import { Link, useParams } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { TarjetaAgenda } from '../components/proveedor/TarjetaAgenda'
import { useReserva } from '../hooks/useReserva'
import { useSesion } from '../hooks/useSesion'

export function DetalleReservaProveedorPage() {
  const { id = '' } = useParams()
  const { usuario } = useSesion()
  const { reserva, cargando } = useReserva(id)
  if (cargando) return <p className="texto-suave">Cargando…</p>
  if (!reserva || reserva.proveedorId !== usuario?.proveedorId) {
    return <EstadoVacio titulo="No encontramos esa reserva" texto="Revisa tu agenda."><Link to="/proveedor/agenda" className="boton boton--primario">Mi agenda</Link></EstadoVacio>
  }
  return (
    <section className="contenido--estrecho" style={{ margin: '0 auto' }}>
      <div className="pagina__intro"><h1>Detalle de la reserva</h1></div>
      <ul className="lista"><TarjetaAgenda reserva={reserva} /></ul>
      <div className="acciones"><Link to="/proveedor/agenda" className="boton boton--primario">Mi agenda</Link></div>
    </section>
  )
}
