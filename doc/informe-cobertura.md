# Informe de cobertura (Vitest + v8)

Comando: `npm run test:coverage` · 47 archivos de prueba · 327 pruebas, todas en verde.

| Métrica | Global | Cubiertos/Total |
|---|---|---|
| Statements | 98.69% | 1133/1148 |
| Branches | 97.06% | 761/784 |
| Functions | 99.52% | 422/424 |
| Lines | 99.56% | 926/930 |

Umbral exigido en `vite.config.ts`: 85% en cada métrica, global y **por archivo** (`perFile: true`).

| Archivo | Statements | Branches | Functions | Lines |
|---|---|---|---|---|
| `src/App.tsx` | 100% | 100% | 100% | 100% |
| `src/components/auth/FormularioLogin.tsx` | 100% | 100% | 100% | 100% |
| `src/components/auth/FormularioRecuperar.tsx` | 100% | 100% | 100% | 100% |
| `src/components/auth/FormularioRegistro.tsx` | 97.05% | 90.47% | 100% | 100% |
| `src/components/auth/PanelAuth.tsx` | 100% | 100% | 100% | 100% |
| `src/components/catalogo/FichaProveedor.tsx` | 100% | 100% | 100% | 100% |
| `src/components/catalogo/FiltroEspecies.tsx` | 100% | 100% | 100% | 100% |
| `src/components/catalogo/ListaCatalogo.tsx` | 100% | 100% | 100% | 100% |
| `src/components/catalogo/ListaServicios.tsx` | 100% | 100% | 100% | 100% |
| `src/components/catalogo/PanelSolicitud.tsx` | 100% | 100% | 100% | 100% |
| `src/components/catalogo/TarjetaProveedor.tsx` | 100% | 100% | 100% | 100% |
| `src/components/comunes/Campo.tsx` | 100% | 100% | 100% | 100% |
| `src/components/comunes/CampoSelect.tsx` | 100% | 100% | 100% | 100% |
| `src/components/comunes/EstadoVacio.tsx` | 100% | 100% | 100% | 100% |
| `src/components/comunes/GrupoOpciones.tsx` | 100% | 100% | 100% | 100% |
| `src/components/comunes/Insignia.tsx` | 100% | 100% | 100% | 100% |
| `src/components/comunes/Mensaje.tsx` | 100% | 100% | 100% | 100% |
| `src/components/comunes/Modal.tsx` | 100% | 100% | 100% | 100% |
| `src/components/comunes/SelectorRol.tsx` | 100% | 100% | 100% | 100% |
| `src/components/layout/BarraNavegacion.tsx` | 100% | 100% | 100% | 100% |
| `src/components/layout/Diseno.tsx` | 100% | 100% | 100% | 100% |
| `src/components/layout/MenuLateral.tsx` | 100% | 100% | 100% | 100% |
| `src/components/layout/PiePagina.tsx` | 100% | 100% | 100% | 100% |
| `src/components/layout/RutaProtegida.tsx` | 100% | 100% | 100% | 100% |
| `src/components/propietario/FormularioMascota.tsx` | 95.23% | 90.9% | 100% | 100% |
| `src/components/propietario/TarjetaMascota.tsx` | 100% | 100% | 100% | 100% |
| `src/components/proveedor/AgendaSemanal.tsx` | 100% | 100% | 100% | 100% |
| `src/components/proveedor/FormularioPerfilProveedor.tsx` | 100% | 100% | 100% | 100% |
| `src/components/proveedor/FormularioServicio.tsx` | 97.22% | 93.33% | 100% | 100% |
| `src/components/proveedor/ModalRechazo.tsx` | 100% | 100% | 100% | 100% |
| `src/components/proveedor/TarjetaAgenda.tsx` | 100% | 100% | 100% | 100% |
| `src/components/proveedor/TarjetaServicioProveedor.tsx` | 100% | 100% | 100% | 100% |
| `src/components/reservas/Calendario.tsx` | 90% | 100% | 85.71% | 90% |
| `src/components/reservas/FormularioReserva.tsx` | 100% | 100% | 100% | 100% |
| `src/components/reservas/ResumenReserva.tsx` | 100% | 100% | 100% | 100% |
| `src/components/reservas/SelectorHorario.tsx` | 100% | 100% | 100% | 100% |
| `src/components/reservas/TarjetaSolicitud.tsx` | 100% | 100% | 100% | 100% |
| `src/data/mascotasIniciales.ts` | 100% | 100% | 100% | 100% |
| `src/data/proveedoresIniciales.ts` | 100% | 100% | 100% | 100% |
| `src/data/reservasIniciales.ts` | 100% | 100% | 100% | 100% |
| `src/data/serviciosIniciales.ts` | 100% | 100% | 100% | 100% |
| `src/data/usuariosIniciales.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/SesionProvider.tsx` | 100% | 100% | 100% | 100% |
| `src/hooks/sesionContext.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useAgenda.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useAuth.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useCatalogo.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useDisponibilidad.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useFichaProveedor.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useMascotas.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useProveedor.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useRecurso.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useReserva.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useReservasPropietario.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useServiciosProveedor.ts` | 100% | 100% | 100% | 100% |
| `src/hooks/useSesion.ts` | 100% | 100% | 100% | 100% |
| `src/pages/AgendaConfirmadaPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/AgendaPage.tsx` | 94.11% | 90% | 100% | 100% |
| `src/pages/AgendaSemanaPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/AyudaPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/CatalogoPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/CatalogoProveedorPage.tsx` | 100% | 93.75% | 100% | 100% |
| `src/pages/ComoFuncionaPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/CuentaPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/DetalleReservaProveedorPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/DetalleSolicitudPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/FichaProveedorPage.tsx` | 100% | 90.9% | 100% | 100% |
| `src/pages/InicioPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/LoginPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/MisMascotasPage.tsx` | 100% | 92% | 100% | 100% |
| `src/pages/MisSolicitudesPage.tsx` | 100% | 87.5% | 100% | 100% |
| `src/pages/PerfilPropietarioPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/PerfilProveedorPage.tsx` | 100% | 91.66% | 100% | 100% |
| `src/pages/RecuperarPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/RegistroPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/ReservarPage.tsx` | 100% | 100% | 100% | 100% |
| `src/pages/ServicioFormPage.tsx` | 100% | 94.11% | 100% | 100% |
| `src/pages/SolicitudEnviadaPage.tsx` | 100% | 100% | 100% | 100% |
| `src/services/almacenamiento.ts` | 94.73% | 100% | 100% | 93.75% |
| `src/services/authService.ts` | 100% | 100% | 100% | 100% |
| `src/services/catalogoService.ts` | 100% | 100% | 100% | 100% |
| `src/services/errores.ts` | 100% | 100% | 100% | 100% |
| `src/services/esquemas.ts` | 100% | 100% | 100% | 100% |
| `src/services/mascotaService.ts` | 100% | 100% | 100% | 100% |
| `src/services/proveedorService.ts` | 100% | 100% | 100% | 100% |
| `src/services/repositorio.ts` | 100% | 100% | 100% | 100% |
| `src/services/reservaService.ts` | 100% | 100% | 100% | 100% |
| `src/services/servicioService.ts` | 96.96% | 91.66% | 100% | 100% |
| `src/types/mascota.ts` | 100% | 100% | 100% | 100% |
| `src/types/proveedor.ts` | 100% | 100% | 100% | 100% |
| `src/types/reserva.ts` | 100% | 100% | 100% | 100% |
| `src/types/servicio.ts` | 100% | 100% | 100% | 100% |
| `src/types/usuario.ts` | 100% | 100% | 100% | 100% |
| `src/utils/cifrado.ts` | 100% | 100% | 100% | 100% |
| `src/utils/fechas.ts` | 92.42% | 85% | 95.65% | 96.22% |
| `src/utils/formato.ts` | 100% | 100% | 100% | 100% |
| `src/utils/iconos.tsx` | 100% | 100% | 100% | 100% |
| `src/utils/navegacion.ts` | 100% | 100% | 100% | 100% |
| `src/utils/rutas.ts` | 100% | 100% | 100% | 100% |
| `src/utils/validaciones.ts` | 100% | 100% | 100% | 100% |
| `src/utils/validacionesDominio.ts` | 91.66% | 91.89% | 100% | 100% |
