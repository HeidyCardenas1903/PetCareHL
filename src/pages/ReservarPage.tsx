import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { FormularioReserva } from '../components/reservas/FormularioReserva'
import { useDisponibilidad } from '../hooks/useDisponibilidad'
import { useFichaProveedor } from '../hooks/useFichaProveedor'
import { useMascotas } from '../hooks/useMascotas'
import { useReservasPropietario } from '../hooks/useReservasPropietario'
import { useSesion } from '../hooks/useSesion'
import type { Proveedor } from '../types/proveedor'
import type { Servicio } from '../types/servicio'
import type { DatosReserva } from '../types/reserva'
import { hoyISO, primerDiaConAtencion } from '../utils/fechas'

interface ContenidoProps {
  proveedor: Proveedor
  servicio: Servicio
  propietarioId: string
}

function ReservarContenido({ proveedor, servicio, propietarioId }: ContenidoProps) {
  const navegar = useNavigate()
  const { mascotas, cargando: cargandoMascotas } = useMascotas(propietarioId)
  const { solicitar } = useReservasPropietario(propietarioId)
  const [fecha, setFecha] = useState(() => primerDiaConAtencion(servicio.dias, hoyISO()))
  const { franjas, cargando, recargar } = useDisponibilidad(servicio.id, fecha)

  async function enviar(datos: DatosReserva) {
    const resultado = await solicitar(datos)
    if (resultado.ok) navegar(`/propietario/solicitudes/${resultado.valor.id}/enviada`)
    return resultado
  }

  if (cargandoMascotas) return <p className="texto-suave">Cargando…</p>
  return (
    <section>
      <nav className="miga" aria-label="Migas de pan">
        <Link to="/servicios">Servicios</Link> / <Link to={`/servicios/${proveedor.id}`}>{proveedor.nombreComercial}</Link> / <span>Solicitar reserva</span>
      </nav>
      <div className="pagina__intro">
        <p className="sobretitulo">{servicio.nombre}</p>
        <h1>Prepara su próxima visita</h1>
        <p className="texto-suave">Selecciona tu mascota, la fecha y una hora. El proveedor revisará tu solicitud.</p>
      </div>
      <FormularioReserva proveedor={proveedor} servicio={servicio} mascotas={mascotas} fecha={fecha} onCambiarFecha={setFecha} franjas={franjas} cargandoFranjas={cargando} onEnviar={enviar} onHorarioOcupado={recargar} />
    </section>
  )
}

export function ReservarPage() {
  const { proveedorId = '', servicioId = '' } = useParams()
  const { usuario } = useSesion()
  const { proveedor, servicios, cargando } = useFichaProveedor(proveedorId)
  const servicio = servicios.find((s) => s.id === servicioId)

  if (cargando) return <p className="texto-suave">Cargando…</p>
  if (!proveedor || !servicio || !usuario) {
    return (
      <EstadoVacio titulo="Este servicio ya no está disponible" texto="Vuelve al catálogo para encontrar otro.">
        <Link to="/servicios" className="boton boton--primario">Volver al catálogo</Link>
      </EstadoVacio>
    )
  }
  return <ReservarContenido proveedor={proveedor} servicio={servicio} propietarioId={usuario.id} />
}
