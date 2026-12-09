import { describe, expect, it, vi } from 'vitest'
import { CLAVES, guardarColeccion, leerColeccion, restablecerDatos } from './almacenamiento'
import { esMascota } from './esquemas'
import { repositorio } from './repositorio'
import type { Mascota } from '../types/mascota'

const porDefecto: Mascota[] = [{ id: 'a', propietarioId: 'u', nombre: 'Luna', especie: 'perro', edad: 3 }]

describe('almacenamiento (localStorage)', () => {
  it('devuelve los datos por defecto si no hay nada guardado', () => {
    expect(leerColeccion(CLAVES.mascotas, porDefecto, esMascota)).toEqual(porDefecto)
  })

  it('guarda y vuelve a leer una colección', () => {
    const nuevas: Mascota[] = [{ id: 'b', propietarioId: 'u', nombre: 'Milo', especie: 'gato', edad: 2 }]
    guardarColeccion(CLAVES.mascotas, nuevas)
    expect(leerColeccion(CLAVES.mascotas, porDefecto, esMascota)).toEqual(nuevas)
  })

  it('ignora JSON dañado o con otra forma', () => {
    localStorage.setItem(CLAVES.mascotas, '{no es json')
    expect(leerColeccion(CLAVES.mascotas, porDefecto, esMascota)).toEqual(porDefecto)
    localStorage.setItem(CLAVES.mascotas, JSON.stringify([{ nombre: 'sin id' }]))
    expect(leerColeccion(CLAVES.mascotas, porDefecto, esMascota)).toEqual(porDefecto)
  })

  it('no rompe si el navegador bloquea el almacenamiento', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    expect(() => guardarColeccion(CLAVES.mascotas, porDefecto)).not.toThrow()
  })

  it('restablecer borra los datos y el repositorio vuelve a la demostración', () => {
    repositorio.guardarMascotas([])
    expect(repositorio.mascotas()).toEqual([])
    restablecerDatos()
    expect(repositorio.mascotas().length).toBeGreaterThan(0)
  })
})
