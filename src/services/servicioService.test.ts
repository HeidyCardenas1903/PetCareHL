import { describe, expect, it } from 'vitest'
import type { DatosServicio } from '../types/servicio'
import * as catalogo from './catalogoService'
import * as servicios from './servicioService'

const datos: DatosServicio = { nombre: 'Corte de uñas', descripcion: 'Rápido', precio: 12, duracion: 30, especies: ['perro'], dias: [1, 2, 3], desde: '10:00', hasta: '14:00' }

describe('servicioService (CRUD)', () => {
  it('publica un servicio y aparece en el catálogo público', async () => {
    const s = await servicios.crear('p-mimo', datos, 'publicado')
    expect(s.estado).toBe('publicado')
    expect((await catalogo.obtenerFicha('p-mimo')).servicios.some((x) => x.id === s.id)).toBe(true)
  })

  it('un borrador se guarda incompleto y no aparece en el catálogo', async () => {
    const b = await servicios.crear('p-mimo', { ...datos, precio: null, especies: [] }, 'borrador')
    expect(b.estado).toBe('borrador')
    expect((await servicios.listarPorProveedor('p-mimo')).some((x) => x.id === b.id)).toBe(true)
    expect((await catalogo.obtenerFicha('p-mimo')).servicios.some((x) => x.id === b.id)).toBe(false)
  })

  it('no publica sin precio ni especies', async () => {
    await expect(servicios.crear('p-mimo', { ...datos, precio: null }, 'publicado')).rejects.toMatchObject({ codigo: 'VALIDACION', campos: { precio: expect.any(String) } })
    await expect(servicios.crear('p-mimo', { ...datos, especies: [] }, 'publicado')).rejects.toMatchObject({ campos: { especies: expect.any(String) } })
  })

  it('publica un borrador completo y rechaza uno incompleto', async () => {
    const completo = await servicios.crear('p-patio', datos, 'borrador')
    expect((await servicios.publicar(completo.id)).estado).toBe('publicado')
    const incompleto = await servicios.crear('p-patio', { ...datos, precio: null }, 'borrador')
    await expect(servicios.publicar(incompleto.id)).rejects.toMatchObject({ codigo: 'VALIDACION' })
  })

  it('edita un servicio', async () => {
    const s = await servicios.actualizar('s-consulta', { ...datos, nombre: 'Consulta general', precio: 40 })
    expect(s.nombre).toBe('Consulta general')
    expect((await servicios.obtener('s-consulta')).precio).toBe(40)
  })

  it('elimina un servicio sin reservas activas y bloquea el que las tiene', async () => {
    await expect(servicios.eliminar('s-consulta')).rejects.toMatchObject({ codigo: 'CON_RESERVAS' })
    await servicios.eliminar('s-peso')
    await expect(servicios.obtener('s-peso')).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
  })
})
