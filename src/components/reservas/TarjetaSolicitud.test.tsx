import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderConRouter } from '../../test/utilidades'
import type { ReservaDetallada } from '../../types/reserva'
import { TarjetaSolicitud } from './TarjetaSolicitud'

const base: ReservaDetallada = {
  id: 'r', servicioId: 's-consulta', proveedorId: 'p-olmo', propietarioId: 'u', mascotaId: 'm', fecha: '2026-11-18', hora: '10:30', duracion: 30, estado: 'pendiente',
  servicioNombre: 'Consulta veterinaria', proveedorNombre: 'Clínica Olmo', mascotaNombre: 'Luna', mascotaEspecie: 'perro', propietarioNombre: 'Ana', precio: 35,
}
const dibujar = (r: ReservaDetallada) => renderConRouter(<ul><TarjetaSolicitud reserva={r} /></ul>)

describe('TarjetaSolicitud', () => {
  it('una pendiente muestra sus datos y enlace al detalle', () => {
    dibujar(base)
    expect(screen.getByText('Pendiente')).toBeInTheDocument()
    expect(screen.getByText(/Luna · Perro · 18 nov 2026 · 10:30–11:00 · 35,00 €/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ver detalle/ })).toHaveAttribute('href', '/propietario/solicitudes/r')
    expect(screen.queryByRole('link', { name: 'Elegir otro horario' })).not.toBeInTheDocument()
  })

  it('una rechazada muestra el motivo y permite elegir otro horario', () => {
    dibujar({ ...base, estado: 'rechazada', motivoRechazo: 'Cambio en la agenda' })
    expect(screen.getByText('Cambio en la agenda')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Elegir otro horario' })).toHaveAttribute('href', '/servicios/p-olmo/reservar/s-consulta')
  })

  it('una rechazada sin motivo guardado no muestra el recuadro de motivo', () => {
    dibujar({ ...base, estado: 'rechazada' })
    expect(screen.queryByText('Motivo del rechazo')).not.toBeInTheDocument()
  })

  it('sin especie de mascota (eliminada) no la muestra', () => {
    dibujar({ ...base, mascotaEspecie: null })
    expect(screen.getByText(/^Luna · 18 nov 2026/)).toBeInTheDocument()
  })
})
