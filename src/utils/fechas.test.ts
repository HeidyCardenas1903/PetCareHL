import { describe, expect, it } from 'vitest'
import { celdasDelMes, describirDias, diaSemana, formatearFecha, formatearFechaLarga, primerDiaConAtencion, rangoHorario, siguienteDiaHabil, sumarDias } from './fechas'

describe('fechas', () => {
  it('formatea fechas como en el prototipo', () => {
    expect(formatearFecha('2026-11-18')).toBe('18 nov 2026')
    expect(formatearFechaLarga('2026-11-18')).toBe('Miércoles 18 de noviembre')
  })
  it('calcula el día de la semana (1 = lunes)', () => {
    expect(diaSemana('2026-11-18')).toBe(3)
    expect(diaSemana('2026-11-22')).toBe(7)
  })
  it('suma días y salta fines de semana', () => {
    expect(sumarDias('2026-11-30', 1)).toBe('2026-12-01')
    expect(siguienteDiaHabil('2026-11-21')).toBe('2026-11-23')
    expect(primerDiaConAtencion([1, 2, 3, 4, 5], '2026-11-21')).toBe('2026-11-23')
  })
  it('construye las celdas del mes con huecos iniciales', () => {
    const celdas = celdasDelMes(2026, 10) // noviembre 2026 empieza en domingo
    expect(celdas.slice(0, 6).every((c) => c === null)).toBe(true)
    expect(celdas[6]).toBe('2026-11-01')
    expect(celdas.filter(Boolean)).toHaveLength(30)
  })
  it('describe horarios y días de atención', () => {
    expect(rangoHorario('10:30', 30)).toBe('10:30–11:00')
    expect(describirDias([1, 2, 3, 4, 5])).toBe('Lunes a viernes')
    expect(describirDias([1, 3])).toBe('Lunes, miércoles')
  })
})
