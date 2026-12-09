import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { DatosServicio } from '../types/servicio'
import { useServiciosProveedor } from './useServiciosProveedor'

const datos: DatosServicio = { nombre: 'Corte de uñas', descripcion: '', precio: 12, duracion: 30, especies: ['perro'], dias: [1, 2], desde: '10:00', hasta: '14:00' }

describe('useServiciosProveedor', () => {
  it('carga el catálogo del proveedor', async () => {
    const { result } = renderHook(() => useServiciosProveedor('p-olmo'))
    await waitFor(() => expect(result.current.servicios).toHaveLength(2))
  })

  it('guarda un borrador, lo publica y lo elimina', async () => {
    const { result } = renderHook(() => useServiciosProveedor('p-mimo'))
    await waitFor(() => expect(result.current.cargando).toBe(false))

    let id = ''
    await act(async () => {
      const r = await result.current.crear(datos, 'borrador')
      if (r.ok) id = r.valor.id
    })
    await waitFor(() => expect(result.current.servicios.find((s) => s.id === id)?.estado).toBe('borrador'))

    await act(async () => {
      await result.current.publicar(id)
    })
    await waitFor(() => expect(result.current.servicios.find((s) => s.id === id)?.estado).toBe('publicado'))

    await act(async () => {
      await result.current.eliminar(id)
    })
    await waitFor(() => expect(result.current.servicios.some((s) => s.id === id)).toBe(false))
  })

  it('informa de los campos que faltan al publicar', async () => {
    const { result } = renderHook(() => useServiciosProveedor('p-mimo'))
    await waitFor(() => expect(result.current.cargando).toBe(false))
    await act(async () => {
      const r = await result.current.crear({ ...datos, precio: null, especies: [] }, 'publicado')
      expect(r.ok).toBe(false)
      if (!r.ok) expect(Object.keys(r.campos).sort()).toEqual(['especies', 'precio'])
    })
  })
})

describe('useServiciosProveedor: edición y errores', () => {
  it('actualiza un servicio existente', async () => {
    const { result } = renderHook(() => useServiciosProveedor('p-olmo'))
    await waitFor(() => expect(result.current.servicios).toHaveLength(2))
    await act(async () => {
      expect((await result.current.actualizar('s-consulta', { ...datos, nombre: 'Consulta larga', precio: 50 })).ok).toBe(true)
    })
    await waitFor(() => expect(result.current.servicios.find((s) => s.id === 's-consulta')?.nombre).toBe('Consulta larga'))
  })

  it('no actualiza con datos inválidos ni publica un borrador incompleto', async () => {
    const { result } = renderHook(() => useServiciosProveedor('p-olmo'))
    await waitFor(() => expect(result.current.cargando).toBe(false))
    await act(async () => {
      expect((await result.current.actualizar('s-consulta', { ...datos, nombre: '' })).ok).toBe(false)
      expect((await result.current.publicar('no-existe')).ok).toBe(false)
    })
  })

  it('no elimina un servicio con reservas activas', async () => {
    const { result } = renderHook(() => useServiciosProveedor('p-olmo'))
    await waitFor(() => expect(result.current.servicios).toHaveLength(2))
    await act(async () => {
      const r = await result.current.eliminar('s-consulta')
      expect(r).toMatchObject({ ok: false, error: expect.stringContaining('reservas activas') })
    })
    expect(result.current.servicios).toHaveLength(2)
  })
})
