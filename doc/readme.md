# PetCare: documentación

Aplicación académica de gestión de servicios y cuidados para mascotas, con dos perfiles
(propietario y proveedor). React + TypeScript + Vite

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

Las cuentas de ejemplo **no tienen contraseña**. En «Iniciar sesión» está el bloque
«Acceso de demostración» con dos botones: «Probar como propietaria» (Ana García, mascotas
Luna y Milo) y «Probar como proveedor» (Clínica Olmo, con 3 solicitudes pendientes).

Las cuentas nuevas que se registran sí tienen contraseña, pero nunca se guarda en claro:
se guarda una sal aleatoria y el resumen SHA-256 (`src/utils/cifrado.ts`). Si el navegador
tenía datos de una versión anterior con contraseñas en claro, se borran al abrir la app.

El menú lateral (con sesión) y el pie de la landing tienen «Restablecer datos de demostración».

## Navegación

- **Landing (`/`)**: barra pública con las secciones Conoce PetCare, Servicios, Cómo funciona,
  Para proveedores y Ayuda (enlaces a cada bloque de la página) y el botón «Iniciar sesión».
- **Con sesión**: menú lateral propio de cada perfil (iconos + texto, avatar con iniciales y
  «Salir»). En el celular se convierte en barra superior y barra inferior de pestañas.
