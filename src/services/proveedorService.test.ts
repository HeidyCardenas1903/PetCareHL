import { describe, expect, it } from 'vitest'
import type { DatosProveedor } from '../types/proveedor'
import * as proveedores from './proveedorService'

const datos: DatosProveedor = {
  nombreComercial: ' Clínica Olmo Centro ', responsable: ' Elena ', tipoAtencion: 'Clínica veterinaria', resumen: 'Resumen', descripcion: 'Descripción',
  dias: [1, 2], desde: '08:00', hasta: '12:00', especies: ['perro'],
}

describe('proveedorService', () => {
  it('lista y obtiene proveedores', async () => {
    expect(await proveedores.listar()).toHaveLength(4)
    expect((await proveedores.obtener('p-olmo')).nombreComercial).toBe('Clínica Olmo')
  })

  it('falla si el proveedor no existe', async () => {
    await expect(proveedores.obtener('x')).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
    await expect(proveedores.actualizar('x', datos)).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
  })

  it('actualiza y persiste el perfil, limpiando los espacios', async () => {
    const nuevo = await proveedores.actualizar('p-olmo', datos)
    expect(nuevo).toMatchObject({ nombreComercial: 'Clínica Olmo Centro', responsable: 'Elena', dias: [1, 2], desde: '08:00', correo: 'agenda@olmo.es' })
    expect((await proveedores.obtener('p-olmo')).hasta).toBe('12:00')
  })

  it('valida nombre, días, especies y horario', async () => {
    await expect(proveedores.actualizar('p-olmo', { ...datos, nombreComercial: '' })).rejects.toMatchObject({ campos: { nombreComercial: expect.any(String) } })
    await expect(proveedores.actualizar('p-olmo', { ...datos, dias: [] })).rejects.toMatchObject({ campos: { dias: expect.any(String) } })
    await expect(proveedores.actualizar('p-olmo', { ...datos, especies: [] })).rejects.toMatchObject({ campos: { especies: expect.any(String) } })
    await expect(proveedores.actualizar('p-olmo', { ...datos, desde: '12:00', hasta: '08:00' })).rejects.toMatchObject({ campos: { horario: expect.any(String) } })
  })
})
