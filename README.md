# PetCare

Plataforma web que actúa como **intermediario entre dueños de mascotas y proveedores de servicios**
(veterinarias, peluquerías y guarderías). El dueño busca por especie, compara y solicita una reserva;
el proveedor la recibe en su agenda y la confirma o la rechaza con un motivo.

Curso **Análisis y Diseño de Sistemas (ISV22340)** – Corporación Universitaria Iberoamericana.
Docente: Tatiana Lizbeth Cabrera Vargas. Línea de proyecto B.

## Enlaces

- Sitio desplegado (Vercel): https://petcare-umber-five.vercel.app/
- Prototipo en Figma: https://www.figma.com/design/QhTeFKiblhf06GUTGNbjHL/PetCare
- Tablero Jira (Scrum): https://hvcardenas2005.atlassian.net/jira/software/projects/PC2/boards/1

| Integrante | Responsabilidad | Rama |
|---|---|---|
| Heidy Viviana Cárdenas Soler | Diseño visual, UI kit, wireframes, prototipos de baja y alta fidelidad, navegación en Figma | `dev-heidy` |
| Laura Valentina Ñustes Contento | Desarrollo del MVP en React, pruebas de usabilidad y accesibilidad, pruebas unitarias y de componentes, despliegue, documentación y entrega | `dev-laura` |

| Integrante | Rama | Responsabilidad |
|---|---|---|
| Heidy Viviana Cárdenas Soler | `dev-heidy` | Diseño UX/UI, UI kit, prototipos en Figma, landing page, navegación por perfil, estilos y accesibilidad |
| Laura Valentina Ñustes Contento | `dev-laura` | Arquitectura del front, services y hooks, pruebas automatizadas, pruebas de usabilidad y documentación |

`main` reúne el trabajo de las dos ramas mediante *pull requests* y es la rama que se despliega en Vercel.

## Tecnología

- React 19 + TypeScript + Vite, con `react-router-dom` para las rutas.
- Datos de demostración guardados en `localStorage` (sin backend). Cada service ya es `async`,
  así que conectar una API solo cambia `src/services/repositorio.ts`.
- Pruebas: Vitest + Testing Library (unitarias, de componentes y de integración) con cobertura
  mínima del 85 % por archivo, exigida en `vite.config.ts`.

## Estructura

```text
src/
├── types/        Interfaces del dominio (Usuario, Mascota, Proveedor, Servicio, Reserva)
├── data/         Datos de demostración
├── services/     Fuente de datos (localStorage) y reglas de negocio
├── hooks/        Estado de cada pantalla (cargando, error, datos) y sesión
├── components/   Componentes por área: auth, catalogo, reservas, propietario, proveedor, layout, comunes
├── pages/        Pantallas: unen hooks y componentes
├── styles/       tokens.css (paleta y medidas del UI kit) y app.css
├── utils/        Fechas, validaciones, cifrado, navegación e iconos
└── test/         Configuración y utilidades de las pruebas
```

Más detalle de las capas y las reglas de negocio en [`doc/readme.md`](doc/readme.md).

## Cómo ejecutarlo

```bash
npm install
npm run dev            # servidor de desarrollo
npm run test:run       # pruebas
npm run test:coverage  # pruebas + informe de cobertura (carpeta coverage/)
npm run build          # versión de producción en dist/
```
## Despliegue en Vercel
 
1. Importar el repositorio en [vercel.com](https://vercel.com) (el *framework preset* se detecta como Vite).
2. Comando de build: `npm run build`. Carpeta de salida: `dist`.
3. `vercel.json` redirige todas las rutas a `index.html`, necesario para que React Router funcione al recargar la página o abrir un enlace directo (por ejemplo `/servicios`).
   
## Pruebas
 
```bash
npm test                  # modo interactivo
npm run test:run          # una sola ejecución
npm run test:coverage     # con informe de cobertura
 
El pie de página incluye «Restablecer datos de demostración».

## Acceso de demostración

En «Iniciar sesión» están los botones **Probar como propietaria** y **Probar como proveedor**,
que entran con datos de ejemplo sin escribir contraseña. Las cuentas que se registran guardan
la contraseña cifrada (sal + SHA-256), nunca en texto plano.

## Sprints (Jira)

| Sprint | Fechas (2026) | Objetivo |
|---|---|---|
| Sprint 0 | 21 sep – 4 oct | Comprender el problema y a los usuarios |
| Sprint 1 | 5 – 18 oct | UX, ERS y entrega de la Actividad 1 |
| Sprint 2 | 19 oct – 1 nov | Arquitectura de información y base del prototipo |
| Sprint 3 | 2 – 15 nov | Prototipo en Figma, UI kit y pruebas de usabilidad (Entrega 2) |
| Sprint 4 | 16 nov – 13 dic | MVP codificado, pruebas y despliegue (Actividad 3) |
