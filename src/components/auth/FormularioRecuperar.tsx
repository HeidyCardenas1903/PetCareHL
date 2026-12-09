import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Resultado } from '../../hooks/useRecurso'
import { validarCorreo } from '../../utils/validaciones'
import { Campo } from '../comunes/Campo'
import { Mensaje } from '../comunes/Mensaje'

interface FormularioRecuperarProps {
  onRecuperar: (correo: string) => Promise<Resultado<unknown>>
}

/** Recuperación simulada: no se envía ningún correo real. */
export function FormularioRecuperar({ onRecuperar }: FormularioRecuperarProps) {
  const [correo, setCorreo] = useState('')
  const [error, setError] = useState<string>()
  const [enviado, setEnviado] = useState(false)

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const e = validarCorreo(correo)
    setError(e)
    if (e) return
    const resultado = await onRecuperar(correo)
    if (resultado.ok) setEnviado(true)
    else setError(resultado.error)
  }

  if (enviado) {
    return (
      <section className="tarjeta formulario" aria-labelledby="titulo-enviado">
        <h2 id="titulo-enviado">Revisa tu correo</h2>
        <Mensaje tipo="exito">En esta demostración se simula el envío del enlace de recuperación.</Mensaje>
        <Link to="/" className="boton boton--primario">Volver al inicio</Link>
      </section>
    )
  }
  return (
    <form className="tarjeta formulario" onSubmit={manejarEnvio} noValidate aria-labelledby="titulo-recuperar">
      <h2 id="titulo-recuperar">Recuperar contraseña</h2>
      <p className="texto-suave">Escribe el correo de tu cuenta de demostración para continuar.</p>
      <Campo id="correo-recuperacion" etiqueta="Correo de recuperación" tipo="email" valor={correo} onCambiar={setCorreo} error={error} autoComplete="email" />
      <div className="enlaces-formulario">
        <button type="submit" className="boton boton--primario">Solicitar enlace</button>
        <Link to="/" className="boton boton--secundario">Volver al inicio</Link>
      </div>
    </form>
  )
}
