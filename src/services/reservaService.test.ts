import { describe, expect, it, vi } from 'vitest'
import { diaLaborableFuturo } from '../test/utilidades'
import { hoyISO, sumarDias } from '../utils/fechas'
import * as reservas from './reservaService'

const dia = diaLaborableFuturo()
const dia2 = diaLaborableFuturo(1)
const solicitud = { servicioId: 's-consulta', mascotaId: 'm-luna', fecha: dia2, hora: '12:00' }

describe('reservaService', () => {
  it('genera las franjas de 30 minutos del horario del servicio', async () => {
    const franjas = await reservas.franjasDisponibles('s-consulta', dia2)
    expect(franjas[0].hora).toBe('09:00')
    expect(franjas).toHaveLength(18)
    // a las 10:00 ya hay una reserva confirmada de demostración (Milo)
    expect(franjas.filter((f) => !f.disponible).map((f) => f.hora)).toEqual(['10:00'])
  })

  it('crea una solicitud pendiente sin bloquear el horario', async () => {
    const r = await reservas.crear('u-ana', solicitud)
    expect(r.estado).toBe('pendiente')
    const franja = (await reservas.franjasDisponibles('s-consulta', dia2)).find((f) => f.hora === '12:00')
    expect(franja?.disponible).toBe(true)
  })

  it('al confirmar, la franja queda bloqueada para otras solicitudes', async () => {
    const r = await reservas.crear('u-ana', solicitud)
    await reservas.confirmar(r.id)
    const franja = (await reservas.franjasDisponibles('s-consulta', dia2)).find((f) => f.hora === '12:00')
    expect(franja?.disponible).toBe(false)
    await expect(reservas.crear('u-pablo', { ...solicitud, mascotaId: 'm-toby' })).rejects.toMatchObject({ codigo: 'HORARIO_OCUPADO' })
  })

  it('el bloqueo es del proveedor: otro servicio en el mismo tramo también se bloquea', async () => {
    const r = await reservas.crear('u-ana', solicitud)
    await reservas.confirmar(r.id)
    const franja = (await reservas.franjasDisponibles('s-vacuna', dia2)).find((f) => f.hora === '12:00')
    expect(franja?.disponible).toBe(false)
  })

  it('no deja confirmar dos solicitudes del mismo horario', async () => {
    const a = await reservas.crear('u-ana', solicitud)
    const b = await reservas.crear('u-pablo', { ...solicitud, mascotaId: 'm-toby' })
    await reservas.confirmar(a.id)
    await expect(reservas.confirmar(b.id)).rejects.toMatchObject({ codigo: 'HORARIO_OCUPADO' })
  })

  it('rechazar exige un motivo, lo guarda y libera la franja', async () => {
    const r = await reservas.crear('u-ana', solicitud)
    await expect(reservas.rechazar(r.id, '  ')).rejects.toMatchObject({ codigo: 'MOTIVO_OBLIGATORIO' })
    const rechazada = await reservas.rechazar(r.id, 'Cambio en la agenda')
    expect(rechazada).toMatchObject({ estado: 'rechazada', motivoRechazo: 'Cambio en la agenda' })
    const franja = (await reservas.franjasDisponibles('s-consulta', dia2)).find((f) => f.hora === '12:00')
    expect(franja?.disponible).toBe(true)
  })

  it('una solicitud ya respondida no se puede responder otra vez', async () => {
    await expect(reservas.confirmar('r-4')).rejects.toMatchObject({ codigo: 'ESTADO_NO_VALIDO' })
  })

  it('valida mascota, especie, día de atención y fechas pasadas', async () => {
    await expect(reservas.crear('u-ana', { ...solicitud, mascotaId: 'm-toby' })).rejects.toMatchObject({ codigo: 'VALIDACION' })
    await expect(reservas.crear('u-ana', { ...solicitud, servicioId: 's-bienestar' })).rejects.toMatchObject({ codigo: 'ESPECIE_NO_ADMITIDA' })
    await expect(reservas.crear('u-ana', { ...solicitud, fecha: sumarDias(hoyISO(), -3) })).rejects.toMatchObject({ codigo: 'HORARIO_NO_VALIDO' })
    await expect(reservas.crear('u-ana', { ...solicitud, hora: '09:10' })).rejects.toMatchObject({ codigo: 'HORARIO_NO_VALIDO' })
  })

  it('un servicio en borrador no admite solicitudes', async () => {
    const { crear } = await import('./servicioService')
    const borrador = await crear('p-olmo', { nombre: 'X', descripcion: '', precio: null, duracion: 30, especies: ['perro'], dias: [1], desde: '09:00', hasta: '10:00' }, 'borrador')
    await expect(reservas.crear('u-ana', { ...solicitud, servicioId: borrador.id })).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
  })

  it('lista las solicitudes con nombres resueltos, pendientes primero', async () => {
    const lista = await reservas.listarPorPropietario('u-ana')
    expect(lista.map((r) => r.estado)).toEqual(['pendiente', 'confirmada', 'rechazada'])
    expect(lista[0]).toMatchObject({ servicioNombre: 'Consulta veterinaria', mascotaNombre: 'Luna', proveedorNombre: 'Clínica Olmo', fecha: dia })
  })

  it('la agenda del proveedor muestra las tres solicitudes pendientes', async () => {
    const agenda = await reservas.listarPorProveedor('p-olmo')
    expect(agenda.filter((r) => r.estado === 'pendiente')).toHaveLength(3)
    expect(agenda.find((r) => r.mascotaNombre === 'Toby')?.propietarioNombre).toBe('Pablo Ruiz')
  })
})

describe('reservaService: casos adicionales', () => {
  it('obtiene una reserva con sus datos y falla si no existe', async () => {
    expect(await reservas.obtener('r-4')).toMatchObject({ mascotaNombre: 'Milo', servicioNombre: 'Vacunación', estado: 'confirmada' })
    await expect(reservas.obtener('nada')).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
  })

  it('franjasDisponibles falla con un servicio inexistente', async () => {
    await expect(reservas.franjasDisponibles('nada', dia)).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
  })

  it('un día sin atención o pasado no tiene franjas disponibles', async () => {
    const sabado = sumarDias(dia, (6 - new Date(`${dia}T12:00`).getDay() + 7) % 7 || 7)
    const franjasSabado = await reservas.franjasDisponibles('s-consulta', sabado)
    expect(franjasSabado.length).toBeGreaterThan(0)
    expect(franjasSabado.every((f) => !f.disponible)).toBe(true)
    const pasado = await reservas.franjasDisponibles('s-consulta', sumarDias(hoyISO(), -7))
    expect(pasado.every((f) => !f.disponible)).toBe(true)
  })

  it('hoy las horas que ya pasaron no están disponibles', async () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-18T12:10:00')) // miércoles
    try {
      const franjas = await reservas.franjasDisponibles('s-consulta', '2026-11-18', new Date())
      expect(franjas.find((f) => f.hora === '09:00')?.disponible).toBe(false)
      expect(franjas.find((f) => f.hora === '12:00')?.disponible).toBe(false)
      expect(franjas.find((f) => f.hora === '12:30')?.disponible).toBe(true)
      expect(franjas.find((f) => f.hora === '17:30')?.disponible).toBe(true)
    } finally {
      vi.useRealTimers()
    }
  })

  it('exige fecha y hora al crear', async () => {
    await expect(reservas.crear('u-ana', { ...solicitud, hora: '' })).rejects.toMatchObject({ campos: { franja: expect.any(String) } })
    await expect(reservas.crear('u-ana', { ...solicitud, fecha: '' })).rejects.toMatchObject({ codigo: 'VALIDACION' })
  })

  it('confirmar o rechazar una solicitud inexistente falla', async () => {
    await expect(reservas.confirmar('nada')).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
    await expect(reservas.rechazar('nada', 'motivo')).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
  })

  it('una reserva cuya mascota o servicio ya no existen se muestra con nombres por defecto', async () => {
    const { repositorio } = await import('./repositorio')
    repositorio.guardarMascotas([])
    repositorio.guardarServicios([])
    repositorio.guardarProveedores([])
    repositorio.guardarUsuarios([])
    const r = await reservas.obtener('r-1')
    expect(r).toMatchObject({ mascotaNombre: 'Mascota eliminada', servicioNombre: 'Servicio eliminado', proveedorNombre: 'Proveedor', propietarioNombre: 'Propietario', precio: null, mascotaEspecie: null })
  })
})
