import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { proveedoresIniciales } from '../data/proveedoresIniciales'
import { repositorio } from '../services/repositorio'
import { iniciarSesionDemo, renderApp, CLAVE_PRUEBA, darContrasenaACuentasDemo } from '../test/utilidades'

describe('AyudaPage', () => {
  it('ofrece las tareas de propietarios y proveedores', () => {
    renderApp('/ayuda')
    expect(screen.getByRole('heading', { name: 'Ayuda con PetCare' })).toBeInTheDocument()
    expect(screen.getByText('Elige la tarea que quieres realizar.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Para propietarios' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Para proveedores' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Explorar servicios' })[0]).toHaveAttribute('href', '/servicios')
    expect(screen.getAllByRole('link', { name: 'Acceso profesional' })[0]).toHaveAttribute('href', '/login?rol=proveedor')
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/')
  })
})

describe('ComoFuncionaPage', () => {
  it('explica los tres pasos y enlaza al catálogo', () => {
    renderApp('/como-funciona')
    expect(screen.getByRole('heading', { name: 'Cuidar mejor, en tres pasos' })).toBeInTheDocument()
    for (const paso of ['1. Explora', '2. Solicita', '3. Sigue el estado']) expect(screen.getByRole('heading', { name: paso })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explorar servicios' })).toHaveAttribute('href', '/servicios')
  })
})

describe('CatalogoPage: estados', () => {
  it('muestra "cargando" y luego el número de proveedores', async () => {
    renderApp('/servicios')
    expect(screen.getByText('Cargando proveedores…')).toBeInTheDocument()
    expect(await screen.findByText('4 proveedores disponibles')).toBeInTheDocument()
  })

  it('usa el singular cuando solo hay un proveedor', async () => {
    repositorio.guardarProveedores([proveedoresIniciales[0]])
    renderApp('/servicios')
    expect(await screen.findByText('1 proveedor disponible')).toBeInTheDocument()
  })

  it('con un filtro con resultados indica para qué especie son', async () => {
    renderApp('/servicios')
    await screen.findByText('4 proveedores disponibles')
    await userEvent.click(screen.getByRole('button', { name: 'Roedores' }))
    expect(await screen.findByText('Atención para roedores')).toBeInTheDocument()
    expect(screen.getByRole('article', { name: 'Nido Animal' })).toBeInTheDocument()
  })

  it('con un filtro sin resultados lo dice en el resumen y en el estado vacío', async () => {
    renderApp('/servicios')
    await screen.findByText('4 proveedores disponibles')
    await userEvent.click(screen.getByRole('button', { name: 'Aves' }))
    expect(await screen.findByRole('heading', { name: 'Sin resultados para aves' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Aves' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('muestra el error si falla la lectura de datos', async () => {
    vi.spyOn(repositorio, 'proveedores').mockImplementation(() => {
      throw new Error('No se pudieron leer los proveedores')
    })
    renderApp('/servicios')
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron leer los proveedores')
  })
})

describe('FichaProveedorPage', () => {
  it('muestra la ficha con sus servicios y las migas de pan', async () => {
    renderApp('/servicios/p-olmo')
    expect(await screen.findByRole('heading', { name: 'Clínica Olmo' })).toBeInTheDocument()
    expect(screen.getByText('Elige el servicio que necesita')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Reservar Vacunación' })).toHaveAttribute('href', '/servicios/p-olmo/reservar/s-vacuna')
    expect(screen.getByRole('navigation', { name: 'Migas de pan' })).toHaveTextContent('Servicios / Clínica Olmo')
    expect(screen.getByText('Un cuidado, una solicitud')).toBeInTheDocument()
  })

  it('un proveedor sin servicios no ofrece el encabezado de elección', async () => {
    renderApp('/servicios/p-patio')
    expect(await screen.findByRole('heading', { name: 'Servicios del proveedor' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toHaveAttribute('href', '/servicios')
  })

  it('un proveedor inexistente muestra el mensaje y vuelve al catálogo', async () => {
    renderApp('/servicios/no-existe')
    expect(await screen.findByRole('heading', { name: 'No encontramos a este proveedor' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toBeInTheDocument()
  })
})

describe('LoginPage', () => {
  async function entrar(correo: string) {
    await darContrasenaACuentasDemo()
    await userEvent.type(screen.getByLabelText('Correo'), correo)
    await userEvent.type(screen.getByLabelText('Contraseña'), CLAVE_PRUEBA)
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
  }

  it('con ?rol=proveedor abre la pestaña de proveedor y entra a la agenda', async () => {
    renderApp('/login?rol=proveedor')
    expect(screen.getByRole('button', { name: 'Soy Proveedor' })).toHaveAttribute('aria-pressed', 'true')
    await entrar('agenda@olmo.es')
    expect(await screen.findByRole('heading', { name: 'Tu agenda, en orden' })).toBeInTheDocument()
  })

  it('tras iniciar sesión vuelve a la pantalla a la que intentaba entrar', async () => {
    renderApp('/propietario/mascotas')
    await entrar('ana.garcia@correo.es')
    expect(await screen.findByRole('heading', { name: 'Mis mascotas' })).toBeInTheDocument()
  })

  it('si la pantalla pendiente es de otro rol, entra a la de su perfil', async () => {
    renderApp('/proveedor/catalogo')
    await userEvent.click(screen.getByRole('button', { name: 'Soy Propietario' }))
    await entrar('ana.garcia@correo.es')
    expect(await screen.findByRole('heading', { name: 'Perfil de propietario' })).toBeInTheDocument()
  })

  it('no muestra contraseñas y ofrece el acceso de demostración como propietaria', async () => {
    renderApp('/login')
    expect(document.body.textContent).not.toMatch(/contraseña:/i)
    await userEvent.click(screen.getByRole('button', { name: 'Probar como propietaria' }))
    expect(await screen.findByRole('heading', { name: 'Perfil de propietario' })).toBeInTheDocument()
  })

  it('el acceso de demostración como proveedor abre la agenda', async () => {
    renderApp('/login')
    await userEvent.click(screen.getByRole('button', { name: 'Probar como proveedor' }))
    expect(await screen.findByRole('heading', { name: 'Tu agenda, en orden' })).toBeInTheDocument()
  })

  it('si la cuenta de demostración no existe, lo explica', async () => {
    repositorio.guardarUsuarios([])
    renderApp('/login')
    await userEvent.click(screen.getByRole('button', { name: 'Probar como propietaria' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('La cuenta de demostración no está disponible')
  })

  it('una persona con sesión iniciada no ve el login', () => {
    iniciarSesionDemo('u-ana')
    renderApp('/login')
    expect(screen.getByRole('heading', { name: 'Perfil de propietario' })).toBeInTheDocument()
  })
})

describe('RegistroPage', () => {
  it('con ?rol=proveedor pide los datos del centro y entra a la agenda al registrarse', async () => {
    renderApp('/registro?rol=proveedor')
    expect(screen.getByRole('heading', { name: 'Registra tu centro de atención' })).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Nombre comercial'), 'Vet Luis')
    await userEvent.type(screen.getByLabelText('Persona responsable'), 'Luis Gil')
    await userEvent.selectOptions(screen.getByLabelText('Tipo de atención'), 'Peluquería')
    await userEvent.type(screen.getByLabelText('Tu nombre'), 'Luis')
    await userEvent.type(screen.getByLabelText('Correo'), 'luis@vet.es')
    await userEvent.type(screen.getByLabelText('Contraseña'), '12345678')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(await screen.findByRole('heading', { name: 'Tu agenda, en orden' })).toBeInTheDocument()
    expect(repositorio.proveedores().some((p) => p.nombreComercial === 'Vet Luis')).toBe(true)
  })

  it('un correo repetido muestra el error del prototipo y no cambia de pantalla', async () => {
    renderApp('/registro')
    await userEvent.type(screen.getByLabelText('Nombre'), 'Otra Ana')
    await userEvent.type(screen.getByLabelText('Correo'), 'ana.garcia@correo.es')
    await userEvent.type(screen.getByLabelText('Contraseña'), '12345678')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(await screen.findByText('Este correo ya tiene cuenta. Corrígelo o inicia sesión.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Empieza a cuidar mejor' })).toBeInTheDocument()
  })

  it('una persona con sesión iniciada no ve el registro', () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/registro')
    expect(screen.getByRole('heading', { name: 'Tu agenda, en orden' })).toBeInTheDocument()
  })
})
