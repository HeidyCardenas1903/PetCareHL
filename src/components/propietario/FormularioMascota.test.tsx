import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { FormularioMascota } from './FormularioMascota'

describe('FormularioMascota', () => {
  it('valida nombre, especie y edad', async () => {
    const onGuardar = vi.fn()
    render(<FormularioMascota onGuardar={onGuardar} onCancelar={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: 'Guardar mascota' }))
    expect(screen.getByText('Escribe el nombre de tu mascota')).toBeInTheDocument()
    expect(screen.getByText('Selecciona una especie')).toBeInTheDocument()
    expect(screen.getByText(/edad en años/)).toBeInTheDocument()
    expect(onGuardar).not.toHaveBeenCalled()
  })

  it('envía los datos de una mascota nueva', async () => {
    const onGuardar = vi.fn().mockResolvedValue({ ok: true, valor: null })
    render(<FormularioMascota onGuardar={onGuardar} onCancelar={vi.fn()} />)
    await userEvent.type(screen.getByLabelText('Nombre'), 'Kira')
    await userEvent.selectOptions(screen.getByLabelText('Especie'), 'ave')
    await userEvent.type(screen.getByLabelText('Edad (años)'), '2')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar mascota' }))
    expect(onGuardar).toHaveBeenCalledWith({ nombre: 'Kira', especie: 'ave', edad: 2 })
  })

  it('al editar, parte de los datos de la mascota', () => {
    render(<FormularioMascota inicial={{ id: 'm', propietarioId: 'u', nombre: 'Luna', especie: 'perro', edad: 3 }} onGuardar={vi.fn()} onCancelar={vi.fn()} />)
    expect(screen.getByLabelText('Nombre')).toHaveValue('Luna')
    expect(screen.getByLabelText('Especie')).toHaveValue('perro')
    expect(screen.getByRole('button', { name: 'Guardar cambios' })).toBeInTheDocument()
  })

  it('cancela', async () => {
    const onCancelar = vi.fn()
    render(<FormularioMascota onGuardar={vi.fn()} onCancelar={onCancelar} />)
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(onCancelar).toHaveBeenCalled()
  })
})
