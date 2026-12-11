import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { CLAVE_PRUEBA, darContrasenaACuentasDemo } from '../test/utilidades'
import { useAuth } from './useAuth'

beforeEach(async () => {
  await darContrasenaACuentasDemo()
})

describe('useAuth', () => {
  it('arranca sin sesión', () => {
    const { result } = renderHook(() => useAuth())
    expect(result.current.usuario).toBeNull()
  })

  it('inicia y cierra sesión', async () => {
    const { result } = renderHook(() => useAuth())
    await act(async () => {
      const r = await result.current.iniciarSesion('ana.garcia@correo.es', CLAVE_PRUEBA, 'propietario')
      expect(r.ok).toBe(true)
    })
    expect(result.current.usuario?.nombre).toBe('Ana García')
    await act(async () => result.current.cerrarSesion())
    expect(result.current.usuario).toBeNull()
  })

  it('devuelve el error en lugar de lanzarlo cuando las credenciales fallan', async () => {
    const { result } = renderHook(() => useAuth())
    await act(async () => {
      const r = await result.current.iniciarSesion('ana.garcia@correo.es', 'mal', 'propietario')
      expect(r).toMatchObject({ ok: false, error: expect.stringContaining('no son correctos') })
    })
    expect(result.current.usuario).toBeNull()
  })

  it('recupera la sesión guardada al volver a montar (tras recargar el navegador)', async () => {
    const primera = renderHook(() => useAuth())
    await act(async () => {
      await primera.result.current.iniciarSesion('agenda@olmo.es', CLAVE_PRUEBA, 'proveedor')
    })
    primera.unmount()
    const segunda = renderHook(() => useAuth())
    expect(segunda.result.current.usuario?.proveedorId).toBe('p-olmo')
  })

  it('registra una cuenta y la deja iniciada', async () => {
    const { result } = renderHook(() => useAuth())
    await act(async () => {
      await result.current.registrar({ rol: 'propietario', nombre: 'Marta', correo: 'marta@correo.es', contrasena: '12345678' })
    })
    expect(result.current.usuario?.correo).toBe('marta@correo.es')
  })
})

describe('useAuth: casos adicionales', () => {
  it('registrar devuelve el error si el correo ya existe y no inicia sesión', async () => {
    const { result } = renderHook(() => useAuth())
    await act(async () => {
      const r = await result.current.registrar({ rol: 'propietario', nombre: 'Otra', correo: 'ana.garcia@correo.es', contrasena: '12345678' })
      expect(r).toMatchObject({ ok: false, campos: { correo: expect.stringContaining('ya tiene cuenta') } })
    })
    expect(result.current.usuario).toBeNull()
  })

  it('recuperarContrasena distingue cuentas existentes de inexistentes', async () => {
    const { result } = renderHook(() => useAuth())
    await act(async () => {
      expect((await result.current.recuperarContrasena('ana.garcia@correo.es')).ok).toBe(true)
      expect((await result.current.recuperarContrasena('nadie@correo.es')).ok).toBe(false)
    })
  })

  it('restablecerDemostracion cierra la sesión y borra lo guardado', async () => {
    const { result } = renderHook(() => useAuth())
    await act(async () => {
      await result.current.registrar({ rol: 'propietario', nombre: 'Marta', correo: 'marta@correo.es', contrasena: '12345678' })
    })
    expect(result.current.usuario).not.toBeNull()
    await act(async () => result.current.restablecerDemostracion())
    expect(result.current.usuario).toBeNull()
    expect(localStorage.getItem('petcare:usuarios')).toBeNull()
  })

  it('el acceso de demostración abre la sesión del perfil elegido', async () => {
    const { result } = renderHook(() => useAuth())
    await act(async () => {
      const r = await result.current.iniciarDemostracion('proveedor')
      expect(r.ok).toBe(true)
    })
    expect(result.current.usuario?.id).toBe('u-olmo')
  })

  it('si falla el acceso de demostración, la sesión sigue cerrada', async () => {
    localStorage.setItem('petcare:usuarios', '[]')
    const { result } = renderHook(() => useAuth())
    await act(async () => {
      const r = await result.current.iniciarDemostracion('propietario')
      expect(r.ok).toBe(false)
    })
    expect(result.current.usuario).toBeNull()
  })
})
