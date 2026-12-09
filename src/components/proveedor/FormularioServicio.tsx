import { useState } from 'react'
import type { Resultado } from '../../hooks/useRecurso'
import { ESPECIES, ETIQUETA_ESPECIE } from '../../types/mascota'
import type { Especie } from '../../types/mascota'
import type { DatosServicio, EstadoServicio, Servicio } from '../../types/servicio'
import { DIAS_CORTOS, describirDias } from '../../utils/fechas'
import { formatearPrecio, leerPrecio } from '../../utils/formato'
import { validarServicio } from '../../utils/validacionesDominio'
import type { CamposServicio } from '../../utils/validacionesDominio'
import type { Errores } from '../../utils/validaciones'
import { Campo } from '../comunes/Campo'
import { CampoSelect } from '../comunes/CampoSelect'
import { GrupoOpciones } from '../comunes/GrupoOpciones'
import { Mensaje } from '../comunes/Mensaje'

interface FormularioServicioProps {
  inicial?: Servicio
  /** Valores por defecto (horario y especies del proveedor) cuando se crea un servicio nuevo. */
  porDefecto: Pick<DatosServicio, 'dias' | 'desde' | 'hasta' | 'especies'>
  onGuardar: (datos: DatosServicio, estado: EstadoServicio) => Promise<Resultado<unknown>>
  onCancelar: () => void
}

const DURACIONES = [15, 30, 45, 60, 90, 120]
const OPCIONES_DIAS = DIAS_CORTOS.map((texto, i) => ({ valor: i + 1, texto }))
const OPCIONES_ESPECIES = ESPECIES.map((e) => ({ valor: e, texto: ETIQUETA_ESPECIE[e] }))

/** "Publicar un servicio": publica o guarda un borrador. Muestra una vista previa de la ficha. */
export function FormularioServicio({ inicial, porDefecto, onGuardar, onCancelar }: FormularioServicioProps) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [descripcion, setDescripcion] = useState(inicial?.descripcion ?? '')
  const [precio, setPrecio] = useState(inicial?.precio != null ? String(inicial.precio).replace('.', ',') : '')
  const [duracion, setDuracion] = useState(String(inicial?.duracion ?? 30))
  const [dias, setDias] = useState<number[]>(inicial?.dias ?? porDefecto.dias)
  const [desde, setDesde] = useState(inicial?.desde ?? porDefecto.desde)
  const [hasta, setHasta] = useState(inicial?.hasta ?? porDefecto.hasta)
  const [especies, setEspecies] = useState<Especie[]>(inicial?.especies ?? porDefecto.especies)
  const [errores, setErrores] = useState<Errores<CamposServicio>>({})
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)
  const [guardando, setGuardando] = useState(false)

  function datos(): DatosServicio {
    return { nombre, descripcion, precio: leerPrecio(precio), duracion: Number(duracion), especies, dias, desde, hasta }
  }

  async function guardar(estado: EstadoServicio) {
    const valores = datos()
    const encontrados = validarServicio(valores, estado === 'publicado')
    setErrores(encontrados)
    setErrorGeneral(null)
    if (Object.keys(encontrados).length > 0) return
    setGuardando(true)
    const r = await onGuardar(valores, estado)
    setGuardando(false)
    if (!r.ok) setErrorGeneral(r.error)
  }

  const hayErrores = Object.keys(errores).length > 0
  const vista = datos()
  return (
    <div className="reserva">
      <form className="formulario" noValidate aria-label="Información del servicio" onSubmit={(e) => { e.preventDefault(); void guardar('publicado') }}>
        {hayErrores && <Mensaje tipo="error" titulo="Completa los campos obligatorios">Revisa los campos marcados en rojo para publicar.</Mensaje>}
        {errorGeneral && <Mensaje tipo="error">{errorGeneral}</Mensaje>}
        <h2>Información del servicio</h2>
        <Campo id="servicio-nombre" etiqueta="Nombre del servicio" valor={nombre} onCambiar={setNombre} error={errores.nombre} />
        <Campo id="servicio-descripcion" etiqueta="Descripción del servicio" valor={descripcion} onCambiar={setDescripcion} multilinea ayuda="Explica qué incluye el servicio para que las familias puedan elegir." />
        <div className="formulario__fila">
          <Campo id="servicio-precio" etiqueta="Precio por consulta *" valor={precio} onCambiar={setPrecio} error={errores.precio} ayuda="Importe final orientativo en euros (EUR)." placeholder="35,00" />
          <CampoSelect id="servicio-duracion" etiqueta="Duración" valor={duracion} onCambiar={setDuracion} opciones={DURACIONES.map((d) => ({ valor: String(d), texto: `${d} minutos` }))} error={errores.duracion} />
        </div>
        <h2>Disponibilidad</h2>
        <GrupoOpciones leyenda="Días de atención" opciones={OPCIONES_DIAS} seleccionadas={dias} onCambiar={setDias} error={errores.dias} />
        <div className="formulario__fila">
          <Campo id="servicio-desde" etiqueta="Desde" tipo="time" valor={desde} onCambiar={setDesde} error={errores.horario} />
          <Campo id="servicio-hasta" etiqueta="Hasta" tipo="time" valor={hasta} onCambiar={setHasta} />
        </div>
        <GrupoOpciones leyenda="Especies atendidas *" opciones={OPCIONES_ESPECIES} seleccionadas={especies} onCambiar={setEspecies} error={errores.especies} />
        <div className="acciones">
          <button type="submit" className="boton boton--primario" disabled={guardando}>Publicar servicio</button>
          <button type="button" className="boton boton--secundario" disabled={guardando} onClick={() => void guardar('borrador')}>Guardar borrador</button>
          <button type="button" className="boton boton--enlace" onClick={onCancelar}>Cancelar</button>
        </div>
      </form>
      <aside className="tarjeta tarjeta--lila formulario" aria-label="Vista previa">
        <h2>Así se verá tu servicio</h2>
        <div className="servicio">
          <div className="servicio__info">
            <h3>{vista.nombre || 'Nombre del servicio'}</h3>
            <p className="servicio__meta">{vista.duracion} minutos · {describirDias(dias)}</p>
            <p className="texto-suave">{vista.descripcion || 'Aquí aparecerá la descripción.'}</p>
            <p>{especies.map((e) => ETIQUETA_ESPECIE[e]).join(' y ') || 'Sin especies'}</p>
          </div>
          <p className="servicio__precio">{formatearPrecio(vista.precio)}</p>
        </div>
        <p className="texto-suave">Comprueba el precio, las especies y tu horario. Las familias verán esta información al solicitar una cita.</p>
        <p className="texto-suave">Proveedor ficticio para este prototipo. No se muestran acreditaciones ni reseñas.</p>
      </aside>
    </div>
  )
}
