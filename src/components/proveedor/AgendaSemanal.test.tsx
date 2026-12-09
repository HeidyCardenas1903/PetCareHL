import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ReservaDetallada } from '../../types/reserva'
import { AgendaSemanal } from './AgendaSemanal'

function reserva(id: string, fecha: string, hora: string, estado: ReservaDetallada['estado'], mascota: string): ReservaDetallada {
  return { id, servicioId: 's', proveedorId: 'p', propietarioId: 'u', mascotaId: 'm', fecha, hora, duracion: 30, estado, servicioNombre: 'Consulta', proveedorNombre: 'Olmo', mascotaNombre: mascota, mascotaEspecie: 'perro', propietarioNombre: 'Ana', precio: 35 }
}

describe('AgendaSemanal', () => {
  // 2026-11-18 es miércoles; su semana va del lunes 16 al domingo 22
  const reservas = [
    reserva('1', '2026-11-18', '11:30', 'pendiente', 'Nala'),
    reserva('2', '2026-11-18', '10:30', 'confirmada', 'Luna'),
    reserva('3', '2026-11-18', '12:00', 'rechazada', 'Rechazada'),
    reserva('4', '2026-11-25', '10:00', 'pendiente', 'OtraSemana'),
  ]

  it('muestra los siete días de la semana de la fecha de referencia', () => {
    render(<AgendaSemanal reservas={reservas} referencia="2026-11-18" />)
    const dias = screen.getAllByRole('region')
    expect(dias).toHaveLength(7)
    expect(dias[0]).toHaveAccessibleName('Lunes 16 de noviembre')
    expect(dias[6]).toHaveAccessibleName('Domingo 22 de noviembre')
  })

  it('lista las reservas del día ordenadas por hora con su estado', () => {
    render(<AgendaSemanal reservas={reservas} referencia="2026-11-18" />)
    const miercoles = screen.getByRole('region', { name: 'Miércoles 18 de noviembre' })
    const items = within(miercoles).getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent('10:30–11:00 · Luna · Consulta · Confirmada')
    expect(items[1]).toHaveTextContent('11:30–12:00 · Nala · Consulta · Pendiente')
  })

  it('no muestra las rechazadas ni las de otra semana, y marca los días vacíos', () => {
    render(<AgendaSemanal reservas={reservas} referencia="2026-11-18" />)
    expect(screen.queryByText(/Rechazada/)).not.toBeInTheDocument()
    expect(screen.queryByText(/OtraSemana/)).not.toBeInTheDocument()
    expect(screen.getAllByText('Sin solicitudes')).toHaveLength(6)
  })

  it('un domingo de referencia muestra la semana que termina ese día', () => {
    render(<AgendaSemanal reservas={[]} referencia="2026-11-22" />)
    expect(screen.getAllByRole('region')[0]).toHaveAccessibleName('Lunes 16 de noviembre')
  })
})
