import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Resultado } from '../../hooks/useRecurso'
import { TIPOS_ATENCION } from '../../types/usuario'
import type { DatosRegistro, Rol, TipoAtencion } from '../../types/usuario'
import { validarRegistro } from '../../utils/validacionesDominio'
import type { CamposRegistro } from '../../utils/validacionesDominio'
import type { Errores } from '../../utils/validaciones'
import { Campo } from '../comunes/Campo'
import { CampoSelect } from '../comunes/CampoSelect'
import { Mensaje } from '../comunes/Mensaje'
import { SelectorRol } from '../comunes/SelectorRol'

interface FormularioRegistroProps {
  rolInicial?: Rol
  onRegistrar: (datos: DatosRegistro) => Promise<Resultado<unknown>>
}

/** Registro de propietarios y proveedores: valida antes de enviar y muestra el error de correo repetido. */
export function FormularioRegistro({ rolInicial = 'propietario', onRegistrar }: FormularioRegistroProps) {
  const [rol, setRol] = useState<Rol>(rolInicial)
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [nombreComercial, setNombreComercial] = useState('')
  const [responsable, setResponsable] = useState('')
  const [tipo, setTipo] = useState<TipoAtencion | ''>('')
  const [errores, setErrores] = useState<Errores<CamposRegistro>>({})
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const campoCorreo = useRef<HTMLInputElement>(null)

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos: DatosRegistro = {
      rol,
      nombre,
      correo,
      contrasena,
      ...(rol === 'proveedor' ? { nombreComercial, responsable, tipoAtencion: tipo || undefined } : {}),
    }
    const encontrados = validarRegistro(datos)
    setErrores(encontrados)
    setErrorGeneral(null)
    if (Object.keys(encontrados).length > 0) return
    setEnviando(true)
    const resultado = await onRegistrar(datos)
    setEnviando(false)
    if (!resultado.ok) {
      setErrores(resultado.campos)
      if (Object.keys(resultado.campos).length === 0) setErrorGeneral(resultado.error)
    }
  }

  const esProveedor = rol === 'proveedor'
  return (
    <section className="tarjeta" aria-labelledby="titulo-registro">
      <form className="formulario" onSubmit={manejarEnvio} noValidate>
        <h2 id="titulo-registro">¿Cómo quieres usar PetCare?</h2>
        <SelectorRol rol={rol} onCambiar={(r) => { setRol(r); setErrores({}) }} />
        {esProveedor ? (
          <>
            <Campo id="nombre-comercial" etiqueta="Nombre comercial" valor={nombreComercial} onCambiar={setNombreComercial} error={errores.nombreComercial} placeholder="Clínica Olmo" />
            <Campo id="responsable" etiqueta="Persona responsable" valor={responsable} onCambiar={setResponsable} error={errores.responsable} placeholder="Dra. Elena Martín" />
            <CampoSelect id="tipo-atencion" etiqueta="Tipo de atención" valor={tipo} onCambiar={(v) => setTipo(v as TipoAtencion | '')} placeholder="Selecciona una opción" opciones={TIPOS_ATENCION.map((t) => ({ valor: t, texto: t }))} error={errores.tipoAtencion} />
          </>
        ) : (
          <Campo id="nombre" etiqueta="Nombre" valor={nombre} onCambiar={setNombre} error={errores.nombre} autoComplete="name" placeholder="Ana García" />
        )}
        {esProveedor && <Campo id="nombre" etiqueta="Tu nombre" valor={nombre} onCambiar={setNombre} error={errores.nombre} autoComplete="name" />}
        <Campo id="correo" etiqueta="Correo" tipo="email" valor={correo} onCambiar={setCorreo} error={errores.correo} autoComplete="email" referencia={campoCorreo} placeholder="nombre@correo.es" />
        {errores.correo?.startsWith('Este correo') && (
          <button type="button" className="boton boton--secundario boton--pequeno" onClick={() => { setCorreo(''); setErrores({}); campoCorreo.current?.focus() }}>
            Corregir correo
          </button>
        )}
        <Campo id="contrasena" etiqueta="Contraseña" tipo="password" valor={contrasena} onCambiar={setContrasena} error={errores.contrasena} ayuda="Utiliza al menos 8 caracteres." autoComplete="new-password" />
        <p className="texto-suave">Al crear tu cuenta, aceptas los términos de uso y la política de privacidad de PetCare.</p>
        {errorGeneral && <Mensaje tipo="error">{errorGeneral}</Mensaje>}
        <div className="enlaces-formulario">
          <button type="submit" className="boton boton--primario" disabled={enviando}>
            {enviando ? 'Creando…' : 'Crear cuenta'}
          </button>
          <Link to="/login" className="boton boton--secundario">
            Ya tengo cuenta
          </Link>
        </div>
      </form>
    </section>
  )
}
