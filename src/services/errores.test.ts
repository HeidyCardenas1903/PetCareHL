import { describe, expect, it } from 'vitest'
import { ErrorServicio, lanzarSiHayErrores } from './errores'

describe('errores de servicio', () => {
  it('ErrorServicio lleva código, mensaje y campos', () => {
    const e = new ErrorServicio('VALIDACION', 'Falta algo', { nombre: 'Falta' })
    expect(e).toBeInstanceOf(Error)
    expect(e).toMatchObject({ name: 'ErrorServicio', codigo: 'VALIDACION', message: 'Falta algo', campos: { nombre: 'Falta' } })
    expect(new ErrorServicio('NO_ENCONTRADO', 'x').campos).toEqual({})
  })

  it('lanzarSiHayErrores no hace nada si todos los campos están bien', () => {
    expect(() => lanzarSiHayErrores({})).not.toThrow()
    expect(() => lanzarSiHayErrores({ nombre: undefined })).not.toThrow()
  })

  it('lanza con el primer mensaje y todos los campos con error', () => {
    try {
      lanzarSiHayErrores({ a: undefined, b: 'Error B', c: 'Error C' })
      expect.unreachable()
    } catch (e) {
      expect(e).toMatchObject({ codigo: 'VALIDACION', message: 'Error B', campos: { b: 'Error B', c: 'Error C' } })
    }
  })
})
