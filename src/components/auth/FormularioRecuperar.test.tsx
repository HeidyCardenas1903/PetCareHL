import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderConRouter } from '../../test/utilidades'
import { FormularioRecuperar } from './FormularioRecuperar'

describe('FormularioRecuperar', () => {
  it('valida el correo antes de pedir el enlace', async () => {
    const onRecuperar = vi.fn()
    renderConRouter(<FormularioRecuperar onRecuperar={onRecuperar} />)
    await userEvent.click(screen.getByRole('button', { name: 'Solicitar enlace' }))
    expect(screen.getByText('Escribe tu correo')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Correo de recuperación'), 'sin-arroba')
    await userEvent.click(screen.getByRole('button', { name: 'Solicitar enlace' }))
    expect(screen.getByText('Escribe un correo válido')).toBeInTheDocument()
    expect(onRecuperar).not.toHaveBeenCalled()
  })

  it('muestra la confirmación simulada cuando el servicio acepta', async () => {
    const onRecuperar = vi.fn().mockResolvedValue({ ok: true, valor: undefined })
    renderConRouter(<FormularioRecuperar onRecuperar={onRecuperar} />)
    await userEvent.type(screen.getByLabelText('Correo de recuperación'), 'ana@correo.es')
    await userEvent.click(screen.getByRole('button', { name: 'Solicitar enlace' }))
    expect(await screen.findByRole('heading', { name: 'Revisa tu correo' })).toBeInTheDocument()
    expect(onRecuperar).toHaveBeenCalledWith('ana@correo.es')
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/')
  })

  it('muestra el error del servicio si la cuenta no existe', async () => {
    const onRecuperar = vi.fn().mockResolvedValue({ ok: false, error: 'No encontramos una cuenta con ese correo.', campos: {} })
    renderConRouter(<FormularioRecuperar onRecuperar={onRecuperar} />)
    await userEvent.type(screen.getByLabelText('Correo de recuperación'), 'nadie@correo.es')
    await userEvent.click(screen.getByRole('button', { name: 'Solicitar enlace' }))
    expect(await screen.findByText('No encontramos una cuenta con ese correo.')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Revisa tu correo' })).not.toBeInTheDocument()
  })
})
