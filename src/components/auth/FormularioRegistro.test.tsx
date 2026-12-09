import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderConRouter } from '../../test/utilidades'
import { FormularioRegistro } from './FormularioRegistro'

describe('FormularioRegistro', () => {
  it('valida los campos del propietario', async () => {
    const onRegistrar = vi.fn()
    renderConRouter(<FormularioRegistro onRegistrar={onRegistrar} />)
    await userEvent.type(screen.getByLabelText('Contraseña'), '123')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(screen.getByText('Escribe tu nombre')).toBeInTheDocument()
    expect(screen.getByText('Escribe tu correo')).toBeInTheDocument()
    expect(screen.getByText('Utiliza al menos 8 caracteres')).toBeInTheDocument()
    expect(onRegistrar).not.toHaveBeenCalled()
  })

  it('registra a un propietario', async () => {
    const onRegistrar = vi.fn().mockResolvedValue({ ok: true, valor: null })
    renderConRouter(<FormularioRegistro onRegistrar={onRegistrar} />)
    await userEvent.type(screen.getByLabelText('Nombre'), 'Ana García')
    await userEvent.type(screen.getByLabelText('Correo'), 'ana@correo.es')
    await userEvent.type(screen.getByLabelText('Contraseña'), '12345678')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(onRegistrar).toHaveBeenCalledWith(expect.objectContaining({ rol: 'propietario', nombre: 'Ana García', correo: 'ana@correo.es' }))
  })

  it('al elegir "Soy Proveedor" pide los datos del centro', async () => {
    const onRegistrar = vi.fn().mockResolvedValue({ ok: true, valor: null })
    renderConRouter(<FormularioRegistro onRegistrar={onRegistrar} />)
    await userEvent.click(screen.getByRole('button', { name: 'Soy Proveedor' }))
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(screen.getByText('Escribe el nombre comercial')).toBeInTheDocument()
    expect(screen.getByText('Escribe la persona responsable')).toBeInTheDocument()
    expect(screen.getByText('Selecciona el tipo de atención')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('Nombre comercial'), 'Clínica Olmo')
    await userEvent.type(screen.getByLabelText('Persona responsable'), 'Dra. Elena Martín')
    await userEvent.selectOptions(screen.getByLabelText('Tipo de atención'), 'Clínica veterinaria')
    await userEvent.type(screen.getByLabelText('Tu nombre'), 'Elena')
    await userEvent.type(screen.getByLabelText('Correo'), 'agenda@olmo.es')
    await userEvent.type(screen.getByLabelText('Contraseña'), '12345678')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(onRegistrar).toHaveBeenCalledWith(expect.objectContaining({ rol: 'proveedor', nombreComercial: 'Clínica Olmo', tipoAtencion: 'Clínica veterinaria' }))
  })

  it('muestra el error de correo repetido y permite corregirlo', async () => {
    const mensaje = 'Este correo ya tiene cuenta. Corrígelo o inicia sesión.'
    const onRegistrar = vi.fn().mockResolvedValue({ ok: false, error: mensaje, campos: { correo: mensaje } })
    renderConRouter(<FormularioRegistro onRegistrar={onRegistrar} />)
    await userEvent.type(screen.getByLabelText('Nombre'), 'Ana')
    await userEvent.type(screen.getByLabelText('Correo'), 'ana.garcia@correo.es')
    await userEvent.type(screen.getByLabelText('Contraseña'), '12345678')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(await screen.findByText(mensaje)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Corregir correo' }))
    expect(screen.getByLabelText('Correo')).toHaveValue('')
    expect(screen.getByLabelText('Correo')).toHaveFocus()
  })
})
