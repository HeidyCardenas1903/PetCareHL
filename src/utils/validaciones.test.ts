import { describe, expect, it } from 'vitest'
import { formatearPrecio, leerPrecio } from './formato'
import { validarContrasena, validarCorreo } from './validaciones'
import { validarMascota, validarRegistro, validarServicio } from './validacionesDominio'

const servicioValido = { nombre: 'Consulta', descripcion: '', precio: 35, duracion: 30, especies: ['perro' as const], dias: [1], desde: '09:00', hasta: '18:00' }

describe('validaciones', () => {
  it('valida el correo y la contraseña', () => {
    expect(validarCorreo('')).toBe('Escribe tu correo')
    expect(validarCorreo('sin-arroba')).toBe('Escribe un correo válido')
    expect(validarCorreo('ana@correo.es')).toBeUndefined()
    expect(validarContrasena('1234567')).toMatch(/al menos 8/)
    expect(validarContrasena('12345678')).toBeUndefined()
  })

  it('el registro de proveedor exige los datos del centro', () => {
    const errores = validarRegistro({ rol: 'proveedor', nombre: 'Elena', correo: 'a@b.es', contrasena: '12345678' })
    expect(Object.keys(errores).sort()).toEqual(['nombreComercial', 'responsable', 'tipoAtencion'])
    expect(validarRegistro({ rol: 'propietario', nombre: 'Ana', correo: 'a@b.es', contrasena: '12345678' })).toEqual({})
  })

  it('valida mascotas', () => {
    expect(validarMascota({ nombre: ' ', especie: 'perro', edad: 3 }).nombre).toBeDefined()
    expect(validarMascota({ nombre: 'Luna', especie: 'perro', edad: -1 }).edad).toBeDefined()
    expect(validarMascota({ nombre: 'Luna', especie: 'perro', edad: 3 })).toEqual({})
  })

  it('un borrador solo exige nombre; publicar exige precio, especie y horario', () => {
    const incompleto = { ...servicioValido, precio: null, especies: [] }
    expect(validarServicio(incompleto, false)).toEqual({})
    expect(Object.keys(validarServicio(incompleto, true)).sort()).toEqual(['especies', 'precio'])
    expect(validarServicio({ ...servicioValido, desde: '18:00', hasta: '09:00' }, true).horario).toBeDefined()
  })

  it('formatea y lee precios en euros', () => {
    expect(formatearPrecio(35)).toBe('35,00 €')
    expect(leerPrecio('35,5')).toBe(35.5)
    expect(leerPrecio('abc')).toBeNull()
    expect(leerPrecio('0')).toBeNull()
  })
})
