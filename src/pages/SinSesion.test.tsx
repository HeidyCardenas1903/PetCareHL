import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { ReactElement } from 'react'
import { describe, expect, it } from 'vitest'
import { SesionProvider } from '../hooks/SesionProvider'
import { AgendaConfirmadaPage } from './AgendaConfirmadaPage'
import { AgendaSemanaPage } from './AgendaSemanaPage'
import { PerfilPropietarioPage } from './PerfilPropietarioPage'
import { PerfilProveedorPage } from './PerfilProveedorPage'

// Las rutas protegidas nunca dibujan estas páginas sin sesión, pero si ocurriera
// (por ejemplo, la sesión caduca mientras la pantalla está abierta) no deben romperse.
function sinSesion(pagina: ReactElement) {
  return render(
    <MemoryRouter>
      <SesionProvider>{pagina}</SesionProvider>
    </MemoryRouter>,
  )
}

describe('páginas privadas sin sesión', () => {
  it('el perfil del propietario se muestra vacío y sin mascotas', async () => {
    sinSesion(<PerfilPropietarioPage />)
    expect(screen.getByRole('heading', { name: 'Perfil de propietario' })).toBeInTheDocument()
    expect(await screen.findByText('Aún no has registrado mascotas.')).toBeInTheDocument()
  })

  it('el perfil profesional indica que no encuentra el perfil', async () => {
    sinSesion(<PerfilProveedorPage />)
    expect(await screen.findByRole('heading', { name: 'No encontramos tu perfil profesional' })).toBeInTheDocument()
  })

  it('la agenda semanal se muestra sin reservas', async () => {
    sinSesion(<AgendaSemanaPage />)
    expect(await screen.findAllByText('Sin solicitudes')).toHaveLength(7)
  })

  it('la agenda confirmada muestra el estado vacío', async () => {
    sinSesion(<AgendaConfirmadaPage />)
    expect(await screen.findByRole('heading', { name: 'Aún no hay reservas confirmadas' })).toBeInTheDocument()
  })
})
