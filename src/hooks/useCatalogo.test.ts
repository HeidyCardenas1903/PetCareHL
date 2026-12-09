import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useCatalogo } from './useCatalogo'

describe('useCatalogo', () => {
  it('carga todos los proveedores y filtra por especie', async () => {
    const { result } = renderHook(() => useCatalogo())
    await waitFor(() => expect(result.current.items).toHaveLength(4))

    act(() => result.current.setFiltro('roedor'))
    await waitFor(() => expect(result.current.items.map((i) => i.proveedor.nombreComercial)).toEqual(['Nido Animal']))

    act(() => result.current.setFiltro('ave'))
    await waitFor(() => expect(result.current.items).toEqual([]))
    expect(result.current.filtro).toBe('ave')
  })
})
