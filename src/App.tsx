import { Navigate, Route, Routes } from 'react-router-dom'
import { Diseno } from './components/layout/Diseno'
import { RutaProtegida } from './components/layout/RutaProtegida'
import { AgendaConfirmadaPage } from './pages/AgendaConfirmadaPage'
import { AgendaPage } from './pages/AgendaPage'
import { AgendaSemanaPage } from './pages/AgendaSemanaPage'
import { AyudaPage } from './pages/AyudaPage'
import { CatalogoPage } from './pages/CatalogoPage'
import { CatalogoProveedorPage } from './pages/CatalogoProveedorPage'
import { ComoFuncionaPage } from './pages/ComoFuncionaPage'
import { CuentaPage } from './pages/CuentaPage'
import { DetalleReservaProveedorPage } from './pages/DetalleReservaProveedorPage'
import { DetalleSolicitudPage } from './pages/DetalleSolicitudPage'
import { FichaProveedorPage } from './pages/FichaProveedorPage'
import { InicioPage } from './pages/InicioPage'
import { LoginPage } from './pages/LoginPage'
import { MisMascotasPage } from './pages/MisMascotasPage'
import { MisSolicitudesPage } from './pages/MisSolicitudesPage'
import { PerfilPropietarioPage } from './pages/PerfilPropietarioPage'
import { PerfilProveedorPage } from './pages/PerfilProveedorPage'
import { RecuperarPage } from './pages/RecuperarPage'
import { RegistroPage } from './pages/RegistroPage'
import { ReservarPage } from './pages/ReservarPage'
import { ServicioFormPage } from './pages/ServicioFormPage'
import { SolicitudEnviadaPage } from './pages/SolicitudEnviadaPage'

/** Mapa de rutas: lo público, lo exclusivo del propietario y lo exclusivo del proveedor. */
export default function App() {
  return (
    <Routes>
      <Route element={<Diseno />}>
        <Route index element={<InicioPage />} />
        <Route path="registro" element={<RegistroPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="recuperar" element={<RecuperarPage />} />
        <Route path="ayuda" element={<AyudaPage />} />
        <Route path="como-funciona" element={<ComoFuncionaPage />} />
        <Route path="servicios" element={<CatalogoPage />} />
        <Route path="servicios/:proveedorId" element={<FichaProveedorPage />} />

        <Route element={<RutaProtegida rol="propietario" />}>
          <Route path="servicios/:proveedorId/reservar/:servicioId" element={<ReservarPage />} />
          <Route path="propietario/perfil" element={<PerfilPropietarioPage />} />
          <Route path="propietario/mascotas" element={<MisMascotasPage />} />
          <Route path="propietario/cuenta" element={<CuentaPage />} />
          <Route path="propietario/solicitudes" element={<MisSolicitudesPage />} />
          <Route path="propietario/solicitudes/:id" element={<DetalleSolicitudPage />} />
          <Route path="propietario/solicitudes/:id/enviada" element={<SolicitudEnviadaPage />} />
        </Route>

        <Route element={<RutaProtegida rol="proveedor" />}>
          <Route path="proveedor/agenda" element={<AgendaPage />} />
          <Route path="proveedor/agenda/semana" element={<AgendaSemanaPage />} />
          <Route path="proveedor/agenda/confirmadas" element={<AgendaConfirmadaPage />} />
          <Route path="proveedor/reservas/:id" element={<DetalleReservaProveedorPage />} />
          <Route path="proveedor/catalogo" element={<CatalogoProveedorPage />} />
          <Route path="proveedor/catalogo/nuevo" element={<ServicioFormPage />} />
          <Route path="proveedor/catalogo/:servicioId/editar" element={<ServicioFormPage />} />
          <Route path="proveedor/perfil" element={<PerfilProveedorPage />} />
          <Route path="proveedor/cuenta" element={<CuentaPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
