import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { Mensaje } from '../components/comunes/Mensaje'
import { ModalRechazo } from '../components/proveedor/ModalRechazo'
import { TarjetaAgenda } from '../components/proveedor/TarjetaAgenda'
import { useAgenda } from '../hooks/useAgenda'
import { useSesion } from '../hooks/useSesion'
import type { ReservaDetallada } from '../types/reserva'

export function AgendaPage() {
  const { usuario } = useSesion()
  const { pendientes, cargando, error, confirmar, rechazar } = useAgenda(usuario?.proveedorId ?? '')
  const [rechazando, setRechazando] = useState<ReservaDetallada | null>(null)
  const [aviso, setAviso] = useState<{ tipo: 'error' | 'exito'; titulo?: string; texto: string } | null>(null)

  async function alConfirmar(r: ReservaDetallada) {
    const res = await confirmar(r.id)
    setAviso(res.ok ? { tipo: 'exito', titulo: 'Solicitud confirmada', texto: 'La franja queda bloqueada para otras solicitudes.' } : { tipo: 'error', texto: res.error })
  }
  async function alRechazar(motivo: string) {
    if (!rechazando) return { ok: false as const, error: 'No hay solicitud', campos: {} }
    const res = await rechazar(rechazando.id, motivo)
    if (res.ok) {
      setRechazando(null)
      setAviso({ tipo: 'exito', titulo: 'Solicitud rechazada', texto: 'La franja vuelve a estar disponible. El propietario verá el motivo.' })
    }
    return res
  }

  return (
    <section>
      <div className="pagina__intro">
        <p className="sobretitulo">Panel del proveedor</p>
        <h1>Tu agenda, en orden</h1>
        <p className="texto-suave">Revisa las nuevas solicitudes y confirma los cuidados que podrás atender.</p>
      </div>
      <nav className="pestanas" aria-label="Secciones de la agenda" style={{ marginBottom: 16 }}>
        <Link to="/proveedor/agenda" className="pestanas__opcion" aria-current="page">Solicitudes {pendientes.length}</Link>
        <Link to="/proveedor/agenda/confirmadas" className="pestanas__opcion">Agenda confirmada</Link>
        <Link to="/proveedor/catalogo" className="pestanas__opcion">Mi catálogo</Link>
      </nav>
      {error && <Mensaje tipo="error">{error}</Mensaje>}
      {aviso && <Mensaje tipo={aviso.tipo} titulo={aviso.titulo}>{aviso.texto}</Mensaje>}
      {cargando ? (
        <p className="texto-suave">Cargando agenda…</p>
      ) : pendientes.length === 0 ? (
        <EstadoVacio titulo="Sin solicitudes pendientes" texto="Las nuevas reservas aparecerán aquí con su fecha, hora, servicio y mascota.">
          <Link to="/proveedor/catalogo" className="boton boton--secundario">Mi catálogo</Link>
        </EstadoVacio>
      ) : (
        <>
          <p className="resumen-dia"><strong>{pendientes.length} {pendientes.length === 1 ? 'solicitud pendiente' : 'solicitudes pendientes'}</strong><span className="texto-suave">Ordenadas por fecha y hora</span></p>
          <ul className="lista">{pendientes.map((r) => <TarjetaAgenda key={r.id} reserva={r} onConfirmar={(x) => void alConfirmar(x)} onRechazar={setRechazando} />)}</ul>
        </>
      )}
      <div className="acciones"><Link to="/proveedor/agenda/semana" className="boton boton--secundario">Ver toda la semana</Link></div>
      {rechazando && <ModalRechazo reserva={rechazando} onEnviar={alRechazar} onCancelar={() => setRechazando(null)} />}
    </section>
  )
}
