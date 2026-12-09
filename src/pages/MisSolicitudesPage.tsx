import { Link } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { Mensaje } from '../components/comunes/Mensaje'
import { TarjetaSolicitud } from '../components/reservas/TarjetaSolicitud'
import { useReservasPropietario } from '../hooks/useReservasPropietario'
import { useSesion } from '../hooks/useSesion'

export function MisSolicitudesPage() {
  const { usuario } = useSesion()
  const { reservas, cargando, error } = useReservasPropietario(usuario?.id ?? '')
  return (
    <section>
      <div className="pagina__intro">
        <p className="sobretitulo">Tus cuidados en un solo lugar</p>
        <h1>Mis solicitudes</h1>
        <p className="texto-suave">Consulta el estado de tus reservas y la respuesta de cada proveedor.</p>
      </div>
      {error && <Mensaje tipo="error">{error}</Mensaje>}
      {cargando ? (
        <p className="texto-suave">Cargando solicitudes…</p>
      ) : reservas.length === 0 ? (
        <EstadoVacio titulo="Aún no tienes solicitudes" texto="Cuando solicites un servicio, aquí verás su estado.">
          <Link to="/servicios" className="boton boton--primario">Buscar servicios</Link>
        </EstadoVacio>
      ) : (
        <>
          <p className="texto-suave" style={{ marginBottom: 12 }}>Próximas visitas e historial</p>
          <ul className="lista">{reservas.map((r) => <TarjetaSolicitud key={r.id} reserva={r} />)}</ul>
          <Mensaje tipo="info">Una solicitud pendiente aún no es una reserva confirmada. Si el proveedor la rechaza, encontrarás su motivo debajo del servicio.</Mensaje>
        </>
      )}
      <div className="acciones"><Link to="/servicios" className="boton boton--secundario">Buscar servicios</Link></div>
    </section>
  )
}
