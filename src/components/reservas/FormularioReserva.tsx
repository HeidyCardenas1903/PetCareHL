import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Resultado } from '../../hooks/useRecurso'
import type { Mascota } from '../../types/mascota'
import { NOMBRE_ESPECIE } from '../../types/mascota'
import type { DatosReserva, Franja } from '../../types/reserva'
import type { Proveedor } from '../../types/proveedor'
import type { Servicio } from '../../types/servicio'
import { diaSemana, hoyISO, formatearFecha } from '../../utils/fechas'
import { CampoSelect } from '../comunes/CampoSelect'
import { Mensaje } from '../comunes/Mensaje'
import { Calendario } from './Calendario'
import { ResumenReserva } from './ResumenReserva'
import { SelectorHorario } from './SelectorHorario'

interface FormularioReservaProps {
  proveedor: Proveedor
  servicio: Servicio
  mascotas: Mascota[]
  fecha: string
  onCambiarFecha: (fecha: string) => void
  franjas: Franja[]
  cargandoFranjas: boolean
  onEnviar: (datos: DatosReserva) => Promise<Resultado<unknown>>
  /** Se llama cuando el horario elegido ya no está libre, para refrescar las franjas. */
  onHorarioOcupado: () => void
}

/** Formulario "Solicitar reserva": mascota, fecha, hora y resumen. No cobra nada. */
export function FormularioReserva({ proveedor, servicio, mascotas, fecha, onCambiarFecha, franjas, cargandoFranjas, onEnviar, onHorarioOcupado }: FormularioReservaProps) {
  const compatibles = mascotas.filter((m) => servicio.especies.includes(m.especie))
  const [mascotaId, setMascotaId] = useState(compatibles[0]?.id ?? '')
  const [hora, setHora] = useState('')
  const [error, setError] = useState<{ titulo?: string; texto: string } | null>(null)
  const [enviando, setEnviando] = useState(false)
  const hoy = hoyISO()
  const mascota = compatibles.find((m) => m.id === mascotaId)
  const otras = mascotas.filter((m) => !compatibles.includes(m))

  async function enviar() {
    if (!mascota) return setError({ texto: 'Selecciona una de tus mascotas.' })
    if (!hora) return setError({ texto: 'Elige una hora disponible antes de enviar tu solicitud.' })
    setEnviando(true)
    const r = await onEnviar({ servicioId: servicio.id, mascotaId: mascota.id, fecha, hora })
    setEnviando(false)
    if (!r.ok) {
      const ocupado = r.error.startsWith('Otra reserva acaba de ocupar')
      setError({ titulo: ocupado ? 'Horario ya ocupado' : undefined, texto: r.error })
      if (ocupado) {
        setHora('')
        onHorarioOcupado()
      }
    }
  }

  if (compatibles.length === 0) {
    return (
      <Mensaje tipo="aviso" titulo={mascotas.length === 0 ? 'Aún no tienes mascotas registradas' : 'Este servicio no atiende a tus mascotas'}>
        <p>{mascotas.length === 0 ? 'Registra a tu mascota para poder solicitar una reserva.' : `${proveedor.nombreComercial} atiende a otras especies.`}</p>
        <p><Link to="/propietario/mascotas">Ir a Mis mascotas</Link> · <Link to="/servicios">Volver al catálogo</Link></p>
      </Mensaje>
    )
  }

  return (
    <div className="reserva">
      <form className="formulario" noValidate onSubmit={(e) => { e.preventDefault(); void enviar() }}>
        {error && <Mensaje tipo="error" titulo={error.titulo}>{error.texto}</Mensaje>}
        <CampoSelect
          id="mascota"
          etiqueta="Mascota registrada"
          valor={mascotaId}
          onCambiar={setMascotaId}
          opciones={compatibles.map((m) => ({ valor: m.id, texto: `${m.nombre} · ${NOMBRE_ESPECIE[m.especie]}` }))}
          ayuda={otras.length > 0 ? `También tienes a ${otras.map((m) => `${m.nombre} (${m.especie})`).join(', ')} en tu cuenta, pero este servicio no la atiende.` : undefined}
        />
        <p className="formulario__etiqueta">Fecha de la reserva: {formatearFecha(fecha)}</p>
        <div className="reserva__selector">
          <Calendario
            seleccionada={fecha}
            onSeleccionar={(f) => { onCambiarFecha(f); setHora(''); setError(null) }}
            esElegible={(f) => f >= hoy && servicio.dias.includes(diaSemana(f))}
          />
          <SelectorHorario fecha={fecha} duracion={servicio.duracion} franjas={franjas} cargando={cargandoFranjas} seleccionada={hora} onSeleccionar={(h) => { setHora(h); setError(null) }} />
        </div>
        <div className="acciones">
          <button type="submit" className="boton boton--primario" disabled={enviando}>
            {enviando ? 'Enviando…' : 'Enviar solicitud'}
          </button>
          <Link to={`/servicios/${proveedor.id}`} className="boton boton--secundario">Cancelar</Link>
        </div>
      </form>
      <ResumenReserva proveedorNombre={proveedor.nombreComercial} servicioNombre={servicio.nombre} fecha={fecha} hora={hora} duracion={servicio.duracion} mascota={mascota ? `${mascota.nombre} · ${NOMBRE_ESPECIE[mascota.especie]}` : ''} precio={servicio.precio} />
    </div>
  )
}
