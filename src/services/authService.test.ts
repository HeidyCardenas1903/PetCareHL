import { beforeEach, describe, expect, it } from 'vitest'
import { CLAVE_PRUEBA, darContrasenaACuentasDemo } from '../test/utilidades'
import * as auth from './authService'
import { ErrorServicio } from './errores'
import { repositorio } from './repositorio'

beforeEach(async () => {
  await darContrasenaACuentasDemo()
})

describe('authService', () => {
  it('inicia sesión con la cuenta de demostración y la recuerda', async () => {
    const usuario = await auth.iniciarSesion('ana.garcia@correo.es', CLAVE_PRUEBA, 'propietario')
    expect(usuario.nombre).toBe('Ana García')
    expect(auth.sesionActual()?.id).toBe(usuario.id)
  })

  it('rechaza credenciales incorrectas y roles equivocados', async () => {
    await expect(auth.iniciarSesion('ana.garcia@correo.es', 'mal', 'propietario')).rejects.toMatchObject({ codigo: 'CREDENCIALES' })
    await expect(auth.iniciarSesion('ana.garcia@correo.es', CLAVE_PRUEBA, 'proveedor')).rejects.toMatchObject({ codigo: 'ROL_INCORRECTO' })
    expect(auth.sesionActual()).toBeNull()
  })

  it('cierra la sesión', async () => {
    await auth.iniciarSesion('agenda@olmo.es', CLAVE_PRUEBA, 'proveedor')
    await auth.cerrarSesion()
    expect(auth.sesionActual()).toBeNull()
  })

  it('registra un propietario y deja la sesión iniciada', async () => {
    const usuario = await auth.registrar({ rol: 'propietario', nombre: 'Marta', correo: 'marta@correo.es', contrasena: '12345678' })
    expect(auth.sesionActual()?.id).toBe(usuario.id)
    expect(repositorio.usuarios().some((u) => u.correo === 'marta@correo.es')).toBe(true)
  })

  it('registra un proveedor creando también su perfil profesional', async () => {
    const usuario = await auth.registrar({ rol: 'proveedor', nombre: 'Luis', correo: 'luis@vet.es', contrasena: '12345678', nombreComercial: 'Vet Luis', responsable: 'Luis Gil', tipoAtencion: 'Clínica veterinaria' })
    expect(usuario.proveedorId).toBeDefined()
    expect(repositorio.proveedores().find((p) => p.id === usuario.proveedorId)?.nombreComercial).toBe('Vet Luis')
  })

  it('no permite correos repetidos (sin distinguir mayúsculas)', async () => {
    const intento = auth.registrar({ rol: 'propietario', nombre: 'Otra Ana', correo: 'ANA.GARCIA@correo.es', contrasena: '12345678' })
    await expect(intento).rejects.toBeInstanceOf(ErrorServicio)
    await expect(intento).rejects.toMatchObject({ codigo: 'CORREO_DUPLICADO' })
  })

  it('valida los datos del registro', async () => {
    await expect(auth.registrar({ rol: 'propietario', nombre: '', correo: 'x', contrasena: '1' })).rejects.toMatchObject({ codigo: 'VALIDACION' })
  })

  it('simula la recuperación de contraseña solo para cuentas existentes', async () => {
    await expect(auth.recuperarContrasena('ana.garcia@correo.es')).resolves.toBeUndefined()
    await expect(auth.recuperarContrasena('nadie@correo.es')).rejects.toMatchObject({ codigo: 'SIN_CUENTA' })
  })
})

describe('authService: casos adicionales', () => {
  it('sesionActual es null si el id guardado no corresponde a ningún usuario', () => {
    localStorage.setItem('petcare:sesion', 'fantasma')
    expect(auth.sesionActual()).toBeNull()
  })

  it('el error de rol incorrecto nombra el tipo de cuenta real', async () => {
    await expect(auth.iniciarSesion('agenda@olmo.es', CLAVE_PRUEBA, 'propietario')).rejects.toThrow('Esta cuenta es profesional')
    await expect(auth.iniciarSesion('ana.garcia@correo.es', CLAVE_PRUEBA, 'proveedor')).rejects.toThrow('Esta cuenta es de propietario')
  })

  it('al registrar un proveedor sin tipo usa clínica y asigna foto según el tipo', async () => {
    const peluqueria = await auth.registrar({ rol: 'proveedor', nombre: 'Rosa', correo: 'rosa@pelu.es', contrasena: '12345678', nombreComercial: 'Pelu Rosa', responsable: 'Rosa', tipoAtencion: 'Peluquería' })
    expect(repositorio.proveedores().find((p) => p.id === peluqueria.proveedorId)?.foto).toBe('/img/proveedor-mimo.jpg')
    const guarderia = await auth.registrar({ rol: 'proveedor', nombre: 'Sol', correo: 'sol@guarde.es', contrasena: '12345678', nombreComercial: 'Guarde Sol', responsable: 'Sol', tipoAtencion: 'Guardería' })
    expect(repositorio.proveedores().find((p) => p.id === guarderia.proveedorId)?.foto).toBe('/img/proveedor-patio.jpg')
  })

  it('ofrece cuentas de demostración y puede restablecer los datos', async () => {
    expect(await auth.cuentasDemostracion()).toHaveLength(2)
    await auth.registrar({ rol: 'propietario', nombre: 'Marta', correo: 'marta@correo.es', contrasena: '12345678' })
    expect(repositorio.usuarios().some((u) => u.correo === 'marta@correo.es')).toBe(true)
    await auth.restablecerDemostracion()
    expect(repositorio.usuarios().some((u) => u.correo === 'marta@correo.es')).toBe(false)
    expect(auth.sesionActual()).toBeNull()
  })

  it('guarda la contraseña cifrada, nunca en claro', async () => {
    await auth.registrar({ rol: 'propietario', nombre: 'Marta', correo: 'marta@correo.es', contrasena: 'mi-clave-123' })
    const guardado = localStorage.getItem('petcare:usuarios') ?? ''
    expect(guardado).not.toContain('mi-clave-123')
    expect(guardado).toContain('"resumen"')
    await auth.cerrarSesion()
    expect((await auth.iniciarSesion('marta@correo.es', 'mi-clave-123', 'propietario')).nombre).toBe('Marta')
  })

  it('una cuenta de demostración no acepta contraseña: se entra con el acceso de demostración', async () => {
    localStorage.clear()
    await expect(auth.iniciarSesion('ana.garcia@correo.es', 'cualquiera', 'propietario')).rejects.toMatchObject({ codigo: 'CREDENCIALES' })
    expect((await auth.iniciarDemostracion('propietario')).id).toBe('u-ana')
    expect((await auth.iniciarDemostracion('proveedor')).id).toBe('u-olmo')
    expect(repositorio.idSesion()).toBe('u-olmo')
  })
})
