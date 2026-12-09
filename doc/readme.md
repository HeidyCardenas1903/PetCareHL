# PetCare: documentación

Aplicación académica de gestión de servicios y cuidados para mascotas, con dos perfiles
(propietario y proveedor). React + TypeScript + Vite, con la arquitectura del repositorio
`mini-crud-front` de la profesora.

Diagrama original de la profesora:
componente react → hook (administra estados, cargas y errores) → Service (peticiones HTTP: get, post, patch, put, delete) → backend.

## Flujo de capas

COMPONENTE → HOOK → SERVICE → FUENTE DE DATOS (hoy localStorage, mañana HTTP)

| Capa | Carpeta | Responsabilidad |
|---|---|---|
| Tipos | `src/types/` | Interfaces: `Usuario`, `Mascota`, `Proveedor`, `Servicio`, `Reserva` |
| Datos | `src/data/` | Datos de demostración, separados de la lógica |
| Fuente de datos | `src/services/repositorio.ts`, `almacenamiento.ts`, `esquemas.ts` | Lee y escribe localStorage y valida la forma de lo leído |
| Services | `src/services/*Service.ts` | Funciones `async` con reglas de negocio y CRUD; lanzan `ErrorServicio` |
| Hooks | `src/hooks/` | Estados cargando/error/datos y operaciones (`useRecurso` es la base) |
| Componentes | `src/components/` | Solo props y JSX, organizados por área |
| Pantallas | `src/pages/` | Unen hooks con componentes (el papel de `App.tsx` en el repo de ejemplo) |
| Rutas | `src/App.tsx` | `react-router-dom`; `RutaProtegida` separa propietario y proveedor |
| Estilos | `src/styles/` | `tokens.css` (paleta del prototipo) y `app.css` |
| Pruebas | `*.test.ts(x)` junto a cada archivo y `src/test/` | Vitest + Testing Library |

## Extensión respecto al repositorio de la profesora

El repositorio de ejemplo solo mencionaba la capa Service en esta documentación; en el código, el hook
hablaba directamente con `almacenamiento.ts`. Aquí se crea `src/services/` y esa capa existe de verdad.

## Conectar un backend

Cada función de `*Service.ts` ya es `async`. Para usar un servidor se cambia el interior de
`repositorio.ts` (o de cada service) por `fetch`: listar → GET, crear → POST, reemplazar → PUT,
cambiar el estado de una reserva → PATCH, eliminar → DELETE. Hooks y componentes no cambian.

## Reglas de negocio (en `services/`)

- Una solicitud nace Pendiente y no bloquea el horario.
- Al confirmar, la franja queda bloqueada para todo el proveedor.
- Al rechazar es obligatorio un motivo; la franja vuelve a quedar libre.
- Una mascota o un servicio con reservas pendientes o confirmadas no se puede eliminar.
- Un borrador solo exige nombre; para publicar hacen falta precio, especies, días y horario.
- Los borradores no aparecen en el catálogo público.

## Cuentas de demostración

Contraseña de todas: `petcare12345`.

- Propietaria: `ana.garcia@correo.es` (mascotas Luna y Milo).
- Proveedor: `agenda@olmo.es` (Clínica Olmo, con 3 solicitudes pendientes).
- Otros: `hola@mimo.es`, `hola@elpatio.es`, `consulta@nidoanimal.es`.

El pie de página tiene «Restablecer datos de demostración».

## Decisiones sobre el prototipo (PDF)

- Se corrigieron incoherencias: las fichas de Mimo y Nido mostraban los servicios de la clínica y una
  solicitud tenía «3500 €» y no tenía fecha.
- Las fechas de las solicitudes de demostración se calculan a partir de «hoy».
- El PDF no tiene pantallas para registrar, editar o eliminar mascotas, ni para editar el perfil
  profesional o los servicios; se diseñaron reutilizando los componentes del prototipo.
- Seguridad: las contraseñas se guardan en claro en localStorage solo por ser una demostración.
  No hay servidor ni cobros reales.
