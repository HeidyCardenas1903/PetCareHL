import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { DatosProveedor } from '../types/proveedor'
import { useProveedor } from './useProveedor'

const datos: DatosProveedor = { nombreComercial: 'Olmo 2', responsable: 'Elena', tipoAtencion: 'Clínica veterinaria', resumen: 'r', descripcion: 'd', dias: [1], desde: '09:00', hasta: '12:00', especies: ['gato'] }

describe('useProveedor', () => {
  it('carga el perfil del proveedor', async () => {
    const { result } = renderHook(() => useProveedor('p-olmo'))
    expect(result.current.proveedor).toBeNull()
    await waitFor(() => expect(result.current.proveedor?.nombreComercial).toBe('Clínica Olmo'))
  })

  it('actualiza el perfil y lo recarga', async () => {
    const { result } = renderHook(() => useProveedor('p-olmo'))
    await waitFor(() => expect(result.current.cargando).toBe(false))
    await act(async () => {
      expect((await result.current.actualizar(datos)).ok).toBe(true)
    })
    await waitFor(() => expect(result.current.proveedor?.nombreComercial).toBe('Olmo 2'))
  })

  it('devuelve el error de validación sin cambiar el perfil', async () => {
    const { result } = renderHook(() => useProveedor('p-olmo'))
    await waitFor(() => expect(result.current.cargando).toBe(false))
    await act(async () => {
      expect((await result.current.actualizar({ ...datos, dias: [] })).ok).toBe(false)
    })
    expect(result.current.proveedor?.nombreComercial).toBe('Clínica Olmo')
  })

  it('expone el error si el proveedor no existe', async () => {
    const { result } = renderHook(() => useProveedor('x'))
    await waitFor(() => expect(result.current.error).toMatch(/No encontramos/))
    expect(result.current.proveedor).toBeNull()
  })
})
