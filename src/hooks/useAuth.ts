import { useState } from 'react'
import * as authService from '../services/authService'
import type { DatosRegistro, Rol, Usuario } from '../types/usuario'
import { ejecutar } from './useRecurso'

/** Estado de la sesión y operaciones de autenticación (registro, acceso, salida, recuperación). */
export function useAuth() {
  // Inicializador perezoso: la sesión se lee una sola vez, al montar
  const [usuario, setUsuario] = useState<Usuario | null>(() => authService.sesionActual())

  async function registrar(datos: DatosRegistro) {
    const resultado = await ejecutar(() => authService.registrar(datos))
    if (resultado.ok) setUsuario(resultado.valor)
    return resultado
  }

  async function iniciarSesion(correo: string, contrasena: string, rol: Rol) {
    const resultado = await ejecutar(() => authService.iniciarSesion(correo, contrasena, rol))
    if (resultado.ok) setUsuario(resultado.valor)
    return resultado
  }

  async function iniciarDemostracion(rol: Rol) {
    const resultado = await ejecutar(() => authService.iniciarDemostracion(rol))
    if (resultado.ok) setUsuario(resultado.valor)
    return resultado
  }

  async function cerrarSesion() {
    await authService.cerrarSesion()
    setUsuario(null)
  }

  function recuperarContrasena(correo: string) {
    return ejecutar(() => authService.recuperarContrasena(correo))
  }

  async function restablecerDemostracion() {
    await authService.restablecerDemostracion()
    setUsuario(null)
  }

  return { usuario, registrar, iniciarSesion, iniciarDemostracion, cerrarSesion, recuperarContrasena, restablecerDemostracion }
}
