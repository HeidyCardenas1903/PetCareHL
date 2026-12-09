import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { diaLaborableFuturo } from '../test/utilidades'
import { useReservasPropietario } from './useReservasPropietario'

describe('useReservasPropietario', () => {
  it('carga pendientes, confirmadas y rechazadas', async () => {
    const { result } = renderHook(() => useReservasPropietario('u-ana'))
    await waitFor(() => expect(result.current.reservas).toHaveLength(3))
    expect(result.current.reservas.map((r) => r.estado)).toEqual(['pendiente', 'confirmada', 'rechazada'])
  })

  it('envía una solicitud nueva que queda pendiente', async () => {
    const { result } = renderHook(() => useReservasPropietario('u-ana'))
    await waitFor(() => expect(result.current.cargando).toBe(false))
    await act(async () => {
      const r = await result.current.solicitar({ servicioId: 's-consulta', mascotaId: 'm-luna', fecha: diaLaborableFuturo(2), hora: '15:00' })
      expect(r.ok).toBe(true)
    })
    await waitFor(() => expect(result.current.reservas).toHaveLength(4))
  })

  it('muestra el error cuando el horario ya está ocupado', async () => {
    const { result } = renderHook(() => useReservasPropietario('u-ana'))
    await waitFor(() => expect(result.current.cargando).toBe(false))
    await act(async () => {
      const r = await result.current.solicitar({ servicioId: 's-consulta', mascotaId: 'm-luna', fecha: diaLaborableFuturo(1), hora: '10:00' })
      expect(r).toMatchObject({ ok: false, error: expect.stringContaining('Otra reserva acaba de ocupar') })
    })
  })
})
