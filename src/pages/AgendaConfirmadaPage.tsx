import { Link } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { TarjetaAgenda } from '../components/proveedor/TarjetaAgenda'
import { useAgenda } from '../hooks/useAgenda'
import { useSesion } from '../hooks/useSesion'

export function AgendaConfirmadaPage() {
  const { usuario } = useSesion()
  const { confirmadas, cargando } = useAgenda(usuario?.proveedorId ?? '')
  return (
    <section>
      <div className="pagina__intro">
        <h1>Agenda confirmada</h1>
        <p className="texto-suave">Reservas confirmadas por fecha y hora. Estos horarios están bloqueados.</p>
      </div>
      {cargando ? <p className="texto-suave">Cargando…</p> : confirmadas.length === 0 ? (
        <EstadoVacio titulo="Aún no hay reservas confirmadas" texto="Confirma una solicitud para que aparezca aquí." />
      ) : (
        <ul className="lista">{confirmadas.map((r) => <TarjetaAgenda key={r.id} reserva={r} />)}</ul>
      )}
      <div className="acciones">
        <Link to="/proveedor/agenda" className="boton boton--primario">Solicitudes pendientes</Link>
        <Link to="/proveedor/agenda/semana" className="boton boton--secundario">Ver toda la semana</Link>
      </div>
    </section>
  )
}
