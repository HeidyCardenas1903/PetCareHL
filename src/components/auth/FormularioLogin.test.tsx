import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderConRouter } from '../../test/utilidades'
import { FormularioLogin } from './FormularioLogin'

describe('FormularioLogin', () => {
  it('muestra errores y no envía si faltan datos', async () => {
    const onIniciar = vi.fn()
    renderConRouter(<FormularioLogin onIniciar={onIniciar} />)
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
    expect(screen.getByText('Escribe tu correo')).toBeInTheDocument()
    expect(screen.getByText('Escribe tu contraseña')).toBeInTheDocument()
    expect(onIniciar).not.toHaveBeenCalled()
  })

  it('envía el correo, la contraseña y el rol elegido', async () => {
    const onIniciar = vi.fn().mockResolvedValue({ ok: true, valor: null })
    renderConRouter(<FormularioLogin onIniciar={onIniciar} />)
    await userEvent.click(screen.getByRole('button', { name: 'Soy Proveedor' }))
    await userEvent.type(screen.getByLabelText('Correo'), 'agenda@olmo.es')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'clave-solo-pruebas')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
    expect(onIniciar).toHaveBeenCalledWith('agenda@olmo.es', 'clave-solo-pruebas', 'proveedor')
  })

  it('muestra el error devuelto por el servicio', async () => {
    const onIniciar = vi.fn().mockResolvedValue({ ok: false, error: 'El correo o la contraseña no son correctos.', campos: {} })
    renderConRouter(<FormularioLogin onIniciar={onIniciar} />)
    await userEvent.type(screen.getByLabelText('Correo'), 'ana@correo.es')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'x')
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('no son correctos')
  })

  it('ofrece recuperar la contraseña y crear una cuenta', () => {
    renderConRouter(<FormularioLogin onIniciar={vi.fn()} />)
    expect(screen.getByRole('link', { name: 'Olvidé mi contraseña' })).toHaveAttribute('href', '/recuperar')
    expect(screen.getByRole('link', { name: 'Crear una cuenta' })).toHaveAttribute('href', '/registro')
  })
})
