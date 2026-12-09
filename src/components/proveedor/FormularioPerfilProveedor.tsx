import { useState, type FormEvent } from 'react'
import type { Resultado } from '../../hooks/useRecurso'
import { ESPECIES, ETIQUETA_ESPECIE } from '../../types/mascota'
import type { Especie } from '../../types/mascota'
import type { DatosProveedor, Proveedor } from '../../types/proveedor'
import { DIAS_CORTOS } from '../../utils/fechas'
import { validarProveedor } from '../../utils/validacionesDominio'
import type { CamposProveedor } from '../../utils/validacionesDominio'
import type { Errores } from '../../utils/validaciones'
import { Campo } from '../comunes/Campo'
import { GrupoOpciones } from '../comunes/GrupoOpciones'
import { Mensaje } from '../comunes/Mensaje'

interface FormularioPerfilProveedorProps {
  proveedor: Proveedor
  onGuardar: (datos: DatosProveedor) => Promise<Resultado<unknown>>
  onCancelar: () => void
}

/** Edición de los datos públicos del proveedor. */
export function FormularioPerfilProveedor({ proveedor, onGuardar, onCancelar }: FormularioPerfilProveedorProps) {
  const [nombreComercial, setNombreComercial] = useState(proveedor.nombreComercial)
  const [responsable, setResponsable] = useState(proveedor.responsable)
  const [resumen, setResumen] = useState(proveedor.resumen)
  const [descripcion, setDescripcion] = useState(proveedor.descripcion)
  const [dias, setDias] = useState(proveedor.dias)
  const [desde, setDesde] = useState(proveedor.desde)
  const [hasta, setHasta] = useState(proveedor.hasta)
  const [especies, setEspecies] = useState<Especie[]>(proveedor.especies)
  const [errores, setErrores] = useState<Errores<CamposProveedor>>({})
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos: DatosProveedor = { nombreComercial, responsable, tipoAtencion: proveedor.tipoAtencion, resumen, descripcion, dias, desde, hasta, especies }
    const encontrados = validarProveedor(datos)
    setErrores(encontrados)
    setErrorGeneral(null)
    if (Object.keys(encontrados).length > 0) return
    const r = await onGuardar(datos)
    if (!r.ok) setErrorGeneral(r.error)
  }

  return (
    <form className="tarjeta formulario" onSubmit={enviar} noValidate aria-label="Editar perfil profesional">
      <h2>Editar perfil profesional</h2>
      <Campo id="perfil-comercial" etiqueta="Nombre comercial" valor={nombreComercial} onCambiar={setNombreComercial} error={errores.nombreComercial} />
      <Campo id="perfil-responsable" etiqueta="Persona responsable" valor={responsable} onCambiar={setResponsable} error={errores.responsable} />
      <Campo id="perfil-resumen" etiqueta="Resumen para el catálogo" valor={resumen} onCambiar={setResumen} />
      <Campo id="perfil-descripcion" etiqueta="Descripción de la ficha" valor={descripcion} onCambiar={setDescripcion} multilinea />
      <GrupoOpciones leyenda="Días de atención" opciones={DIAS_CORTOS.map((texto, i) => ({ valor: i + 1, texto }))} seleccionadas={dias} onCambiar={setDias} error={errores.dias} />
      <div className="formulario__fila">
        <Campo id="perfil-desde" etiqueta="Desde" tipo="time" valor={desde} onCambiar={setDesde} error={errores.horario} />
        <Campo id="perfil-hasta" etiqueta="Hasta" tipo="time" valor={hasta} onCambiar={setHasta} />
      </div>
      <GrupoOpciones leyenda="Especies atendidas" opciones={ESPECIES.map((e) => ({ valor: e, texto: ETIQUETA_ESPECIE[e] }))} seleccionadas={especies} onCambiar={setEspecies} error={errores.especies} />
      {errorGeneral && <Mensaje tipo="error">{errorGeneral}</Mensaje>}
      <div className="enlaces-formulario">
        <button type="submit" className="boton boton--primario">Guardar cambios</button>
        <button type="button" className="boton boton--secundario" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
