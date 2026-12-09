import { renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { SesionProvider } from './SesionProvider'
import { useSesion } from './useSesion'

describe('useSesion', () => {
  it('falla con un mensaje claro si se usa fuera del proveedor', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    expect(() => renderHook(() => useSesion())).toThrow('useSesion debe usarse dentro de <SesionProvider>')
  })

  it('dentro del proveedor entrega la sesión y las operaciones', () => {
    const envoltura = ({ children }: { children: ReactNode }) => <SesionProvider>{children}</SesionProvider>
    const { result } = renderHook(() => useSesion(), { wrapper: envoltura })
    expect(result.current.usuario).toBeNull()
    expect(typeof result.current.iniciarSesion).toBe('function')
  })
})
