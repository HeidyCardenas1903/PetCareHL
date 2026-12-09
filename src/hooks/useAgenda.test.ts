import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useAgenda } from './useAgenda'

describe('useAgenda', () => {
  it('carga las solicitudes pendientes del proveedor', async () => {
    const { result } = renderHook(() => useAgenda('p-olmo'))
    await waitFor(() => expect(result.current.pendientes).toHaveLength(3))
    expect(result.current.confirmadas).toHaveLength(1)
  })

  it('confirma una solicitud', async () => {
    const { result } = renderHook(() => useAgenda('p-olmo'))
    await waitFor(() => expect(result.current.pendientes).toHaveLength(3))
    await act(async () => {
      expect((await result.current.confirmar('r-1')).ok).toBe(true)
    })
    await waitFor(() => expect(result.current.pendientes).toHaveLength(2))
    expect(result.current.confirmadas).toHaveLength(2)
  })

  it('no rechaza sin motivo y rechaza con él', async () => {
    const { result } = renderHook(() => useAgenda('p-olmo'))
    await waitFor(() => expect(result.current.pendientes).toHaveLength(3))
    await act(async () => {
      expect((await result.current.rechazar('r-2', '')).ok).toBe(false)
    })
    expect(result.current.pendientes).toHaveLength(3)
    await act(async () => {
      expect((await result.current.rechazar('r-2', 'Cambio en la agenda')).ok).toBe(true)
    })
    await waitFor(() => expect(result.current.pendientes).toHaveLength(2))
    expect(result.current.reservas.find((r) => r.id === 'r-2')?.motivoRechazo).toBe('Cambio en la agenda')
  })
})
