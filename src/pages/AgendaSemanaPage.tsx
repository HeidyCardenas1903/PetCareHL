import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mensaje } from '../components/comunes/Mensaje'
import { AgendaSemanal } from '../components/proveedor/AgendaSemanal'
import { useAgenda } from '../hooks/useAgenda'
import { useSesion } from '../hooks/useSesion'
import { hoyISO, sumarDias } from '../utils/fechas'

export function AgendaSemanaPage() {
  const { usuario } = useSesion()
  const { reservas, cargando, error } = useAgenda(usuario?.proveedorId ?? '')
  const [semana, setSemana] = useState(0)
  return (
    <section>
      <div className="pagina__intro">
        <h1>Agenda semanal</h1>
        <p className="texto-suave">Solicitudes ordenadas por día y hora.</p>
      </div>
      <div className="acciones" style={{ marginTop: 0, marginBottom: 16 }}>
        <button type="button" className="boton boton--secundario boton--pequeno" onClick={() => setSemana((s) => s - 1)} disabled={semana <= 0}>Semana anterior</button>
        <button type="button" className="boton boton--secundario boton--pequeno" onClick={() => setSemana((s) => s + 1)}>Semana siguiente</button>
      </div>
      {error && <Mensaje tipo="error">{error}</Mensaje>}
      {cargando ? <p className="texto-suave">Cargando…</p> : <AgendaSemanal reservas={reservas} referencia={sumarDias(hoyISO(), semana * 7)} />}
      <div className="acciones">
        <Link to="/proveedor/agenda" className="boton boton--primario">Revisar solicitudes</Link>
        <Link to="/proveedor/agenda/confirmadas" className="boton boton--secundario">Agenda confirmada</Link>
      </div>
    </section>
  )
}
