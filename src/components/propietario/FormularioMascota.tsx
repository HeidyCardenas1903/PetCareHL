import { useState, type FormEvent } from 'react'
import type { Resultado } from '../../hooks/useRecurso'
import { ESPECIES, NOMBRE_ESPECIE } from '../../types/mascota'
import type { DatosMascota, Especie, Mascota } from '../../types/mascota'
import { validarMascota } from '../../utils/validacionesDominio'
import type { CamposMascota } from '../../utils/validacionesDominio'
import type { Errores } from '../../utils/validaciones'
import { Campo } from '../comunes/Campo'
import { CampoSelect } from '../comunes/CampoSelect'
import { Mensaje } from '../comunes/Mensaje'

interface FormularioMascotaProps {
  /** Si se pasa una mascota, el formulario edita; si no, registra una nueva. */
  inicial?: Mascota
  onGuardar: (datos: DatosMascota) => Promise<Resultado<unknown>>
  onCancelar: () => void
}

export function FormularioMascota({ inicial, onGuardar, onCancelar }: FormularioMascotaProps) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [especie, setEspecie] = useState<Especie | ''>(inicial?.especie ?? '')
  const [edad, setEdad] = useState(inicial ? String(inicial.edad) : '')
  const [errores, setErrores] = useState<Errores<CamposMascota>>({})
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)
  const [guardando, setGuardando] = useState(false)

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = { nombre, especie: especie as Especie, edad: edad.trim() === '' ? NaN : Number(edad) }
    const encontrados = validarMascota(datos)
    setErrores(encontrados)
    setErrorGeneral(null)
    if (Object.keys(encontrados).length > 0) return
    setGuardando(true)
    const r = await onGuardar(datos)
    setGuardando(false)
    if (!r.ok) setErrorGeneral(r.error)
  }

  return (
    <form className="tarjeta formulario" onSubmit={manejarEnvio} noValidate aria-label={inicial ? 'Editar mascota' : 'Registrar mascota'}>
      <h2>{inicial ? `Editar a ${inicial.nombre}` : 'Registrar una mascota'}</h2>
      <Campo id="mascota-nombre" etiqueta="Nombre" valor={nombre} onCambiar={setNombre} error={errores.nombre} placeholder="Luna" />
      <div className="formulario__fila">
        <CampoSelect id="mascota-especie" etiqueta="Especie" valor={especie} onCambiar={(v) => setEspecie(v as Especie | '')} placeholder="Elige una especie" opciones={ESPECIES.map((e) => ({ valor: e, texto: NOMBRE_ESPECIE[e] }))} error={errores.especie} />
        <Campo id="mascota-edad" etiqueta="Edad (años)" tipo="number" valor={edad} onCambiar={setEdad} error={errores.edad} />
      </div>
      {errorGeneral && <Mensaje tipo="error">{errorGeneral}</Mensaje>}
      <div className="enlaces-formulario">
        <button type="submit" className="boton boton--primario" disabled={guardando}>
          {guardando ? 'Guardando…' : inicial ? 'Guardar cambios' : 'Guardar mascota'}
        </button>
        <button type="button" className="boton boton--secundario" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
