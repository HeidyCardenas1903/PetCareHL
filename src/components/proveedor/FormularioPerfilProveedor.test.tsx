import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { proveedoresIniciales } from '../../data/proveedoresIniciales'
import { FormularioPerfilProveedor } from './FormularioPerfilProveedor'

const proveedor = proveedoresIniciales[0]

describe('FormularioPerfilProveedor', () => {
  it('parte de los datos actuales y envía los cambios', async () => {
    const onGuardar = vi.fn().mockResolvedValue({ ok: true, valor: null })
    render(<FormularioPerfilProveedor proveedor={proveedor} onGuardar={onGuardar} onCancelar={vi.fn()} />)
    expect(screen.getByLabelText('Nombre comercial')).toHaveValue('Clínica Olmo')
    await userEvent.clear(screen.getByLabelText('Nombre comercial'))
    await userEvent.type(screen.getByLabelText('Nombre comercial'), 'Olmo Norte')
    await userEvent.click(screen.getByLabelText('Roedores'))
    await userEvent.click(screen.getByLabelText('Vie'))
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(onGuardar).toHaveBeenCalledWith(expect.objectContaining({ nombreComercial: 'Olmo Norte', especies: ['perro', 'gato', 'roedor'], dias: [1, 2, 3, 4], tipoAtencion: 'Clínica veterinaria' }))
  })

  it('muestra los errores de todos los campos obligatorios y no envía', async () => {
    const onGuardar = vi.fn()
    render(<FormularioPerfilProveedor proveedor={proveedor} onGuardar={onGuardar} onCancelar={vi.fn()} />)
    await userEvent.clear(screen.getByLabelText('Nombre comercial'))
    await userEvent.clear(screen.getByLabelText('Persona responsable'))
    for (const dia of ['Lun', 'Mar', 'Mié', 'Jue', 'Vie']) await userEvent.click(screen.getByLabelText(dia))
    for (const especie of ['Perros', 'Gatos']) await userEvent.click(screen.getByLabelText(especie))
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(screen.getByText('Escribe el nombre comercial')).toBeInTheDocument()
    expect(screen.getByText('Escribe la persona responsable')).toBeInTheDocument()
    expect(screen.getByText('Selecciona al menos un día de atención.')).toBeInTheDocument()
    expect(screen.getByText('Selecciona al menos una especie.')).toBeInTheDocument()
    expect(onGuardar).not.toHaveBeenCalled()
  })

  it('valida que el horario sea coherente', async () => {
    render(<FormularioPerfilProveedor proveedor={proveedor} onGuardar={vi.fn()} onCancelar={vi.fn()} />)
    const desde = screen.getByLabelText('Desde')
    await userEvent.clear(desde)
    await userEvent.type(desde, '20:00')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(screen.getByText('La hora de fin debe ser posterior a la de inicio')).toBeInTheDocument()
  })

  it('muestra el error devuelto por el servicio y permite cancelar', async () => {
    const onGuardar = vi.fn().mockResolvedValue({ ok: false, error: 'No se pudo guardar el perfil', campos: {} })
    const onCancelar = vi.fn()
    render(<FormularioPerfilProveedor proveedor={proveedor} onGuardar={onGuardar} onCancelar={onCancelar} />)
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo guardar el perfil')
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(onCancelar).toHaveBeenCalled()
  })
})
