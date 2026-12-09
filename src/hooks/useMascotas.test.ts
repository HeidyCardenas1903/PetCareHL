import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useMascotas } from './useMascotas'

describe('useMascotas', () => {
  it('carga las mascotas del propietario', async () => {
    const { result } = renderHook(() => useMascotas('u-ana'))
    expect(result.current.cargando).toBe(true)
    await waitFor(() => expect(result.current.cargando).toBe(false))
    expect(result.current.mascotas.map((m) => m.nombre).sort()).toEqual(['Luna', 'Milo'])
  })

  it('crea, edita y elimina, recargando la lista', async () => {
    const { result } = renderHook(() => useMascotas('u-ana'))
    await waitFor(() => expect(result.current.cargando).toBe(false))

    let id = ''
    await act(async () => {
      const r = await result.current.crear({ nombre: 'Kira', especie: 'ave', edad: 1 })
      if (r.ok) id = r.valor.id
    })
    await waitFor(() => expect(result.current.mascotas).toHaveLength(3))

    await act(async () => {
      await result.current.actualizar(id, { nombre: 'Kira', especie: 'ave', edad: 2 })
    })
    await waitFor(() => expect(result.current.mascotas.find((m) => m.id === id)?.edad).toBe(2))

    await act(async () => {
      await result.current.eliminar(id)
    })
    await waitFor(() => expect(result.current.mascotas).toHaveLength(2))
  })

  it('devuelve el error de validación sin cambiar la lista', async () => {
    const { result } = renderHook(() => useMascotas('u-ana'))
    await waitFor(() => expect(result.current.cargando).toBe(false))
    await act(async () => {
      const r = await result.current.crear({ nombre: '', especie: 'perro', edad: 1 })
      expect(r.ok).toBe(false)
    })
    expect(result.current.mascotas).toHaveLength(2)
  })
})

describe('useMascotas: errores', () => {
  it('devuelve el error al actualizar una mascota inexistente y al eliminar una con reservas', async () => {
    const { result } = renderHook(() => useMascotas('u-ana'))
    await waitFor(() => expect(result.current.cargando).toBe(false))
    await act(async () => {
      expect((await result.current.actualizar('nada', { nombre: 'X', especie: 'perro', edad: 1 })).ok).toBe(false)
      expect(await result.current.eliminar('m-luna')).toMatchObject({ ok: false })
    })
    expect(result.current.mascotas).toHaveLength(2)
  })

  it('expone el error si falla la carga', async () => {
    const { repositorio } = await import('../services/repositorio')
    vi.spyOn(repositorio, 'mascotas').mockImplementation(() => {
      throw new Error('Fallo de lectura')
    })
    const { result } = renderHook(() => useMascotas('u-ana'))
    await waitFor(() => expect(result.current.error).toBe('Fallo de lectura'))
  })
})
