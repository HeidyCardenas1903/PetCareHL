import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { ReservaDetallada } from '../../types/reserva'
import { ModalRechazo } from './ModalRechazo'

const reserva: ReservaDetallada = {
  id: 'r', servicioId: 's', proveedorId: 'p', propietarioId: 'u', mascotaId: 'm', fecha: '2026-11-18', hora: '10:30', duracion: 30, estado: 'pendiente',
  servicioNombre: 'Consulta veterinaria', proveedorNombre: 'Clínica Olmo', mascotaNombre: 'Luna', mascotaEspecie: 'perro', propietarioNombre: 'Ana García', precio: 35,
}

describe('ModalRechazo', () => {
  it('exige un motivo antes de rechazar', async () => {
    const onEnviar = vi.fn()
    render(<ModalRechazo reserva={reserva} onEnviar={onEnviar} onCancelar={vi.fn()} />)
    expect(screen.getByRole('dialog', { name: 'Indica el motivo del rechazo' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar rechazo' }))
    expect(screen.getByText(/Motivo obligatorio/)).toBeInTheDocument()
    expect(onEnviar).not.toHaveBeenCalled()
  })

  it('envía el motivo elegido', async () => {
    const onEnviar = vi.fn().mockResolvedValue({ ok: true, valor: null })
    render(<ModalRechazo reserva={reserva} onEnviar={onEnviar} onCancelar={vi.fn()} />)
    await userEvent.selectOptions(screen.getByLabelText('Motivo de rechazo *'), 'Cambio en la agenda')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar rechazo' }))
    expect(onEnviar).toHaveBeenCalledWith('Cambio en la agenda')
  })

  it('permite volver sin rechazar', async () => {
    const onCancelar = vi.fn()
    render(<ModalRechazo reserva={reserva} onEnviar={vi.fn()} onCancelar={onCancelar} />)
    await userEvent.click(screen.getByRole('button', { name: 'Volver sin rechazar' }))
    expect(onCancelar).toHaveBeenCalled()
  })
})

describe('ModalRechazo: errores y estado', () => {
  it('muestra el error del servicio y deja volver a intentar', async () => {
    const onEnviar = vi.fn().mockResolvedValue({ ok: false, error: 'Esta solicitud ya fue respondida.', campos: {} })
    render(<ModalRechazo reserva={reserva} onEnviar={onEnviar} onCancelar={vi.fn()} />)
    await userEvent.selectOptions(screen.getByLabelText('Motivo de rechazo *'), 'Otro motivo')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar rechazo' }))
    expect(await screen.findByText('Esta solicitud ya fue respondida.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Enviar rechazo' })).toBeEnabled()
  })

  it('al elegir un motivo desaparece el error de obligatorio', async () => {
    render(<ModalRechazo reserva={reserva} onEnviar={vi.fn()} onCancelar={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: 'Enviar rechazo' }))
    expect(screen.getByText(/Motivo obligatorio/)).toBeInTheDocument()
    await userEvent.selectOptions(screen.getByLabelText('Motivo de rechazo *'), 'Horario no disponible')
    expect(screen.queryByText(/Motivo obligatorio/)).not.toBeInTheDocument()
  })

  it('describe la solicitud que se va a rechazar', () => {
    render(<ModalRechazo reserva={reserva} onEnviar={vi.fn()} onCancelar={vi.fn()} />)
    expect(screen.getByText(/Consulta veterinaria · Luna · 18 nov 2026 10:30–11:00/)).toBeInTheDocument()
  })
})
