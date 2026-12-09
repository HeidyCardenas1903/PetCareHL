import { describe, expect, it } from 'vitest'
import * as mascotas from './mascotaService'

describe('mascotaService (CRUD)', () => {
  it('lista solo las mascotas del propietario', async () => {
    const lista = await mascotas.listarPorPropietario('u-ana')
    expect(lista.map((m) => m.nombre).sort()).toEqual(['Luna', 'Milo'])
  })

  it('crea una mascota y la persiste', async () => {
    const nueva = await mascotas.crear('u-ana', { nombre: '  Kira ', especie: 'ave', edad: 1 })
    expect(nueva.nombre).toBe('Kira')
    const lista = await mascotas.listarPorPropietario('u-ana')
    expect(lista).toHaveLength(3)
  })

  it('valida antes de crear', async () => {
    await expect(mascotas.crear('u-ana', { nombre: '', especie: 'perro', edad: 2 })).rejects.toMatchObject({ codigo: 'VALIDACION' })
  })

  it('actualiza una mascota', async () => {
    const m = await mascotas.actualizar('m-luna', { nombre: 'Luna', especie: 'perro', edad: 4 })
    expect(m.edad).toBe(4)
    await expect(mascotas.actualizar('nada', { nombre: 'X', especie: 'perro', edad: 1 })).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
  })

  it('elimina una mascota sin reservas activas y bloquea la que las tiene', async () => {
    await expect(mascotas.eliminar('m-luna')).rejects.toMatchObject({ codigo: 'CON_RESERVAS' })
    const nueva = await mascotas.crear('u-ana', { nombre: 'Kira', especie: 'ave', edad: 1 })
    await mascotas.eliminar(nueva.id)
    expect((await mascotas.listarPorPropietario('u-ana')).some((m) => m.id === nueva.id)).toBe(false)
  })
})
