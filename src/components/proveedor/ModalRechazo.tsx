import { useState } from 'react'
import type { Resultado } from '../../hooks/useRecurso'
import { MOTIVOS_RECHAZO } from '../../types/reserva'
import type { ReservaDetallada } from '../../types/reserva'
import { formatearFecha, rangoHorario } from '../../utils/fechas'
import { CampoSelect } from '../comunes/CampoSelect'
import { Modal } from '../comunes/Modal'

interface ModalRechazoProps {
  reserva: ReservaDetallada
  onEnviar: (motivo: string) => Promise<Resultado<unknown>>
  onCancelar: () => void
}

/** Pide el motivo del rechazo: es obligatorio y lo verá el propietario. */
export function ModalRechazo({ reserva, onEnviar, onCancelar }: ModalRechazoProps) {
  const [motivo, setMotivo] = useState('')
  const [error, setError] = useState<string>()
  const [enviando, setEnviando] = useState(false)

  async function enviar() {
    if (motivo === '') {
      setError('Motivo obligatorio. Selecciona el motivo que verá el propietario.')
      return
    }
    setEnviando(true)
    const r = await onEnviar(motivo)
    setEnviando(false)
    if (!r.ok) setError(r.error)
  }

  return (
    <Modal titulo="Indica el motivo del rechazo">
      <p className="texto-suave">
        {reserva.servicioNombre} · {reserva.mascotaNombre} · {formatearFecha(reserva.fecha)} {rangoHorario(reserva.hora, reserva.duracion)}. La solicitud sigue pendiente hasta que registres un motivo.
      </p>
      <CampoSelect
        id="motivo-rechazo"
        etiqueta="Motivo de rechazo *"
        valor={motivo}
        onCambiar={(v) => { setMotivo(v); setError(undefined) }}
        placeholder="Selecciona un motivo"
        opciones={MOTIVOS_RECHAZO.map((m) => ({ valor: m, texto: m }))}
        error={error}
      />
      <div className="enlaces-formulario">
        <button type="button" className="boton boton--peligro" disabled={enviando} onClick={() => void enviar()}>Enviar rechazo</button>
        <button type="button" className="boton boton--secundario" onClick={onCancelar}>Volver sin rechazar</button>
      </div>
    </Modal>
  )
}
