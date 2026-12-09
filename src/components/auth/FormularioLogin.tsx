import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Resultado } from '../../hooks/useRecurso'
import type { Rol } from '../../types/usuario'
import { validarCorreo } from '../../utils/validaciones'
import { Campo } from '../comunes/Campo'
import { Mensaje } from '../comunes/Mensaje'
import { SelectorRol } from '../comunes/SelectorRol'

interface FormularioLoginProps {
  rolInicial?: Rol
  onIniciar: (correo: string, contrasena: string, rol: Rol) => Promise<Resultado<unknown>>
}

export function FormularioLogin({ rolInicial = 'propietario', onIniciar }: FormularioLoginProps) {
  const [rol, setRol] = useState<Rol>(rolInicial)
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [errorCorreo, setErrorCorreo] = useState<string>()
  const [errorContrasena, setErrorContrasena] = useState<string>()
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const ec = validarCorreo(correo)
    const ep = contrasena === '' ? 'Escribe tu contraseña' : undefined
    setErrorCorreo(ec)
    setErrorContrasena(ep)
    setErrorGeneral(null)
    if (ec || ep) return
    setEnviando(true)
    const resultado = await onIniciar(correo.trim(), contrasena, rol)
    setEnviando(false)
    if (!resultado.ok) setErrorGeneral(resultado.error)
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-login">
      <form className="formulario" onSubmit={manejarEnvio} noValidate>
        <h2 id="titulo-login" className="solo-lectores">Iniciar sesión</h2>
        <SelectorRol rol={rol} onCambiar={setRol} />
        <Campo id="correo" etiqueta="Correo" tipo="email" valor={correo} onCambiar={setCorreo} error={errorCorreo} autoComplete="email" />
        <Campo id="contrasena" etiqueta="Contraseña" tipo="password" valor={contrasena} onCambiar={setContrasena} error={errorContrasena} autoComplete="current-password" />
        <Link to="/recuperar" className="boton boton--enlace">
          Olvidé mi contraseña
        </Link>
        {errorGeneral && <Mensaje tipo="error">{errorGeneral}</Mensaje>}
        <button type="submit" className="boton boton--primario" disabled={enviando}>
          {enviando ? 'Entrando…' : 'Iniciar sesión'}
        </button>
        <p className="texto-suave">¿Es tu primera vez en PetCare?</p>
        <Link to={rol === 'proveedor' ? '/registro?rol=proveedor' : '/registro'} className="boton boton--secundario">
          Crear una cuenta
        </Link>
      </form>
    </section>
  )
}
