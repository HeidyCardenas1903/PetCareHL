import { describe, expect, it } from 'vitest'
import { usuariosIniciales } from '../data/usuariosIniciales'
import { rutaInicio } from './rutas'

describe('rutaInicio', () => {
  it('sin sesión lleva al inicio público', () => {
    expect(rutaInicio(null)).toBe('/')
  })
  it('cada rol tiene su propia pantalla de inicio', () => {
    expect(rutaInicio(usuariosIniciales.find((u) => u.rol === 'propietario')!)).toBe('/propietario/perfil')
    expect(rutaInicio(usuariosIniciales.find((u) => u.rol === 'proveedor')!)).toBe('/proveedor/agenda')
  })
})
