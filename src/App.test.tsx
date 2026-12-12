import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { diaLaborableFuturo, iniciarSesionDemo, renderApp, CLAVE_PRUEBA, darContrasenaACuentasDemo } from './test/utilidades'
import { formatearFechaLarga } from './utils/fechas'

async function entrar(correo: string, rol: 'Propietario' | 'Proveedor') {
  await darContrasenaACuentasDemo()
  await userEvent.click(screen.getByRole('button', { name: `Soy ${rol}` }))
  await userEvent.type(screen.getByLabelText('Correo'), correo)
  await userEvent.type(screen.getByLabelText('Contraseña'), CLAVE_PRUEBA)
  await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
}

describe('App: navegación y acceso por rol', () => {
  it('la pantalla de inicio ofrece los accesos', () => {
    renderApp('/')
    expect(screen.getByRole('heading', { name: /El punto de encuentro/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Acceso profesional' })).toHaveAttribute('href', '/login?rol=proveedor')
  })

  it('sin sesión, las pantallas privadas llevan al login', () => {
    renderApp('/propietario/solicitudes')
    expect(screen.getByRole('heading', { name: 'Qué bueno verte de nuevo' })).toBeInTheDocument()
  })

  it('un propietario no entra a la agenda del proveedor (y al revés)', () => {
    iniciarSesionDemo('u-ana')
    renderApp('/proveedor/agenda')
    expect(screen.getByRole('heading', { name: 'Perfil de propietario' })).toBeInTheDocument()
  })

  it('un proveedor no entra a las pantallas del propietario', () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/propietario/mascotas')
    expect(screen.getByRole('heading', { name: 'Tu agenda, en orden' })).toBeInTheDocument()
  })

  it('el menú cambia según el rol', () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/agenda')
    const menu = screen.getByRole('navigation', { name: 'Principal' })
    expect(within(menu).getByRole('link', { name: 'Mi catálogo' })).toBeInTheDocument()
    expect(within(menu).queryByRole('link', { name: 'Mis mascotas' })).not.toBeInTheDocument()
  })

  it('inicia y cierra sesión como propietario', async () => {
    renderApp('/login')
    await entrar('ana.garcia@correo.es', 'Propietario')
    expect(await screen.findByRole('heading', { name: 'Perfil de propietario' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }))
    expect(await screen.findByRole('heading', { name: /El punto de encuentro/ })).toBeInTheDocument()
    expect(localStorage.getItem('petcare:sesion')).toBeNull()
  })

  it('muestra el error si el rol no coincide con la cuenta', async () => {
    renderApp('/login')
    await entrar('ana.garcia@correo.es', 'Proveedor')
    expect(await screen.findByRole('alert')).toHaveTextContent('Esta cuenta es de propietario')
  })

  it('registra una cuenta nueva y entra a su perfil', async () => {
    renderApp('/registro')
    await userEvent.type(screen.getByLabelText('Nombre'), 'Marta Gil')
    await userEvent.type(screen.getByLabelText('Correo'), 'marta@correo.es')
    await userEvent.type(screen.getByLabelText('Contraseña'), '12345678')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(await screen.findByRole('heading', { name: 'Perfil de propietario' })).toBeInTheDocument()
    expect(screen.getByText('marta@correo.es')).toBeInTheDocument()
  })

  it('la recuperación de contraseña es simulada', async () => {
    renderApp('/recuperar')
    await userEvent.type(screen.getByLabelText('Correo de recuperación'), 'ana.garcia@correo.es')
    await userEvent.click(screen.getByRole('button', { name: 'Solicitar enlace' }))
    expect(await screen.findByText(/se simula el envío/)).toBeInTheDocument()
  })
})

describe('App: propietario', () => {
  it('filtra el catálogo por especie y muestra el estado vacío de aves', async () => {
    renderApp('/servicios')
    expect(await screen.findByText('4 proveedores disponibles')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Gatos' }))
    expect(await screen.findByText('Atención para gatos')).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(1)
    await userEvent.click(screen.getByRole('button', { name: 'Aves' }))
    expect(await screen.findByRole('heading', { name: 'Sin resultados para aves' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Ver todas las especies' }))
    expect(await screen.findAllByRole('article')).toHaveLength(4)
  })

  it('la ficha de un proveedor sin servicios no permite reservar', async () => {
    renderApp('/servicios/p-patio')
    expect(await screen.findByText('Este proveedor todavía no tiene servicios')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Reservar/ })).not.toBeInTheDocument()
  })

  it('gestiona mascotas: registrar, editar y eliminar', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/mascotas')
    expect(await screen.findByText('Luna')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Registrar mascota' }))
    await userEvent.type(screen.getByLabelText('Nombre'), 'Kira')
    await userEvent.selectOptions(screen.getByLabelText('Especie'), 'ave')
    await userEvent.type(screen.getByLabelText('Edad (años)'), '1')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar mascota' }))
    expect(await screen.findByText('Kira')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Editar a Kira' }))
    await userEvent.clear(screen.getByLabelText('Nombre'))
    await userEvent.type(screen.getByLabelText('Nombre'), 'Kiwi')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(await screen.findByText('Kiwi')).toBeInTheDocument()

    vi.spyOn(window, 'confirm').mockReturnValue(true)
    await userEvent.click(screen.getByRole('button', { name: 'Eliminar a Kiwi' }))
    await vi.waitFor(() => expect(screen.queryByText('Kiwi')).not.toBeInTheDocument())
  })

  it('no elimina una mascota con reservas activas', async () => {
    iniciarSesionDemo('u-ana')
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderApp('/propietario/mascotas')
    await userEvent.click(await screen.findByRole('button', { name: 'Eliminar a Luna' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('reservas activas')
    expect(screen.getByText('Luna')).toBeInTheDocument()
  })

  it('muestra las solicitudes pendientes, confirmadas y rechazadas con su motivo', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/solicitudes')
    expect(await screen.findByText('Pendiente')).toBeInTheDocument()
    expect(screen.getByText('Confirmada')).toBeInTheDocument()
    expect(screen.getByText('Rechazada')).toBeInTheDocument()
    expect(screen.getByText('Motivo del rechazo')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Elegir otro horario' })).toBeInTheDocument()
  })
})

describe('App: flujo completo de una reserva', () => {
  it('el propietario solicita, el proveedor confirma y el horario queda bloqueado', async () => {
    // 1. Ana solicita una consulta para Luna
    iniciarSesionDemo('u-ana')
    const { unmount } = renderApp('/servicios/p-olmo')
    await userEvent.click(await screen.findByRole('link', { name: 'Reservar Consulta veterinaria' }))
    expect(await screen.findByRole('heading', { name: 'Prepara su próxima visita' })).toBeInTheDocument()
    const dia = formatearFechaLarga(diaLaborableFuturo(1))
    if (!screen.queryByRole('button', { name: dia })) await userEvent.click(screen.getByRole('button', { name: 'Mes siguiente' }))
    await userEvent.click(screen.getByRole('button', { name: dia }))
    await userEvent.click(await screen.findByRole('button', { name: '12:00' }))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(await screen.findByText('Solicitud enviada')).toBeInTheDocument()
    expect(screen.getByText('Pendiente')).toBeInTheDocument()
    unmount()

    // 2. El proveedor ve la solicitud nueva y la confirma (los datos sobreviven al "refrescar")
    localStorage.setItem('petcare:sesion', 'u-olmo')
    renderApp('/proveedor/agenda')
    expect(await screen.findByText('4 solicitudes pendientes')).toBeInTheDocument()
    await userEvent.click(screen.getAllByRole('button', { name: /^Confirmar Consulta veterinaria de Luna/ })[0])
    expect(await screen.findByText('Solicitud confirmada')).toBeInTheDocument()
    expect(await screen.findByText('3 solicitudes pendientes')).toBeInTheDocument()
  })

  it('el proveedor rechaza con motivo y el propietario lo ve', async () => {
    iniciarSesionDemo('u-olmo')
    const { unmount } = renderApp('/proveedor/agenda')
    await userEvent.click(await screen.findByRole('button', { name: /^Rechazar Vacunación de Toby/ }))
    const modal = screen.getByRole('dialog', { name: 'Indica el motivo del rechazo' })
    await userEvent.click(within(modal).getByRole('button', { name: 'Enviar rechazo' }))
    expect(within(modal).getByText(/Motivo obligatorio/)).toBeInTheDocument()
    await userEvent.selectOptions(within(modal).getByLabelText('Motivo de rechazo *'), 'Horario no disponible')
    await userEvent.click(within(modal).getByRole('button', { name: 'Enviar rechazo' }))
    expect(await screen.findByText('Solicitud rechazada')).toBeInTheDocument()
    expect(await screen.findByText('2 solicitudes pendientes')).toBeInTheDocument()
    unmount()

    localStorage.setItem('petcare:sesion', 'u-pablo')
    renderApp('/propietario/solicitudes')
    expect(await screen.findByText('Horario no disponible')).toBeInTheDocument()
  })

  it('la agenda confirmada y la semanal muestran las reservas', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/agenda/confirmadas')
    expect(await screen.findByText('Vacunación')).toBeInTheDocument()
    expect(screen.getByText(/Estos horarios están bloqueados/)).toBeInTheDocument()
  })
})

describe('App: proveedor', () => {
  it('publica un servicio desde el formulario', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo/nuevo')
    await userEvent.type(await screen.findByLabelText('Nombre del servicio'), 'Desparasitación')
    await userEvent.type(screen.getByLabelText('Precio por consulta *'), '20')
    await userEvent.click(screen.getByLabelText('Perros'))
    await userEvent.click(screen.getByRole('button', { name: 'Publicar servicio' }))
    expect(await screen.findByText('Servicio publicado')).toBeInTheDocument()
    await userEvent.click(within(screen.getByRole('main')).getByRole('link', { name: 'Mi catálogo' }))
    expect(await screen.findByText(/Desparasitación/)).toBeInTheDocument()
  })

  it('guarda un borrador y lo muestra en el catálogo como borrador', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo/nuevo')
    await userEvent.type(await screen.findByLabelText('Nombre del servicio'), 'Chequeo geriátrico')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar borrador' }))
    expect(await screen.findByText('Borrador guardado')).toBeInTheDocument()
    await userEvent.click(within(screen.getByRole('main')).getByRole('link', { name: 'Mi catálogo' }))
    expect(await screen.findByText('Borrador')).toBeInTheDocument()
  })

  it('edita el perfil profesional', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/perfil')
    await userEvent.click(await screen.findByRole('button', { name: 'Editar perfil' }))
    const campo = screen.getByLabelText('Nombre comercial')
    await userEvent.clear(campo)
    await userEvent.type(campo, 'Clínica Olmo Centro')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(await screen.findByText('Perfil actualizado')).toBeInTheDocument()
    expect(screen.getByText('Clínica Olmo Centro')).toBeInTheDocument()
  })

  it('elimina un servicio sin reservas', async () => {
    iniciarSesionDemo('u-olmo')
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderApp('/proveedor/catalogo/nuevo')
    await userEvent.type(await screen.findByLabelText('Nombre del servicio'), 'Prueba')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar borrador' }))
    await userEvent.click(within(await screen.findByRole('main')).getByRole('link', { name: 'Mi catálogo' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Eliminar Prueba' }))
    expect(await screen.findByText(/se eliminó/)).toBeInTheDocument()
  })
})
