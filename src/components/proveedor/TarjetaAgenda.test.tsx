import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderConRouter } from '../../test/utilidades'
import type { ReservaDetallada } from '../../types/reserva'
import { TarjetaAgenda } from './TarjetaAgenda'

const base: ReservaDetallada = {
  id: 'r', servicioId: 's', proveedorId: 'p', propietarioId: 'u', mascotaId: 'm', fecha: '2026-11-18', hora: '10:30', duracion: 30, estado: 'pendiente',
  servicioNombre: 'Consulta veterinaria', proveedorNombre: 'Clínica Olmo', mascotaNombre: 'Luna', mascotaEspecie: 'perro', propietarioNombre: 'Ana García', precio: 35,
}
const dibujar = (r: ReservaDetallada, onConfirmar?: () => void, onRechazar?: () => void) =>
  renderConRouter(<ul><TarjetaAgenda reserva={r} onConfirmar={onConfirmar} onRechazar={onRechazar} /></ul>)

describe('TarjetaAgenda', () => {
  it('una pendiente muestra Confirmar y Rechazar y avisa con la reserva', async () => {
    const onConfirmar = vi.fn()
    const onRechazar = vi.fn()
    dibujar(base, onConfirmar, onRechazar)
    expect(screen.getByText('Luna · Perro · Ana García')).toBeInTheDocument()
    expect(screen.getByText(/18 nov 2026 · 10:30–11:00 · 35,00 €/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar Consulta veterinaria de Luna' }))
    await userEvent.click(screen.getByRole('button', { name: 'Rechazar Consulta veterinaria de Luna' }))
    expect(onConfirmar).toHaveBeenCalledWith(base)
    expect(onRechazar).toHaveBeenCalledWith(base)
  })

  it('una pendiente sin acciones (solo lectura) no muestra botones de respuesta', () => {
    dibujar(base)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByText('Pendiente')).toBeInTheDocument()
  })

  it('una confirmada no tiene botones de respuesta pero sí enlace al detalle', () => {
    dibujar({ ...base, estado: 'confirmada' }, vi.fn(), vi.fn())
    expect(screen.queryByRole('button', { name: /Confirmar|Rechazar/ })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ver detalle/ })).toHaveAttribute('href', '/proveedor/reservas/r')
    expect(screen.getByText('Confirmada')).toBeInTheDocument()
  })

  it('una rechazada muestra el motivo comunicado', () => {
    dibujar({ ...base, estado: 'rechazada', motivoRechazo: 'Cambio en la agenda' })
    expect(screen.getByText('Motivo comunicado')).toBeInTheDocument()
    expect(screen.getByText('Cambio en la agenda')).toBeInTheDocument()
  })

  it('una rechazada sin motivo guardado no muestra el recuadro', () => {
    dibujar({ ...base, estado: 'rechazada' })
    expect(screen.queryByText('Motivo comunicado')).not.toBeInTheDocument()
  })

  it('si la mascota ya no existe no muestra especie y el precio ausente se indica', () => {
    dibujar({ ...base, mascotaEspecie: null, mascotaNombre: 'Mascota eliminada', precio: null })
    expect(screen.getByText('Mascota eliminada · Ana García')).toBeInTheDocument()
    expect(screen.getByText(/Sin precio/)).toBeInTheDocument()
  })
})
