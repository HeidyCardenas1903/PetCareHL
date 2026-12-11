# PetCare

Aplicación web para la gestión de servicios de cuidado de mascotas (línea de proyecto B).
Curso **Análisis y Diseño de Sistemas (ISV22340)** – Corporación Universitaria Iberoamericana.
Docente: Tatiana Lizbeth Cabrera Vargas.

> La Actividad 1 (identificación del proyecto) se conserva sin cambios en su repositorio y tablero originales.
> Este repositorio reúne el trabajo **desde la Entrega 2**.

## Equipo

| Integrante | Responsabilidad | Rama |
|---|---|---|
| Heidy Viviana Cárdenas Soler | Diseño visual, UI kit, wireframes, prototipos de baja y alta fidelidad, navegación en Figma | `dev-heidy` |
| Laura Valentina Ñustes Contento | Desarrollo del MVP en React, pruebas de usabilidad y accesibilidad, pruebas unitarias y de componentes, despliegue, documentación y entrega | `dev-laura` |

## Gestión del proyecto

| Sprint | Fechas (2026) | Objetivo | Estado |
|---|---|---|---|
| Sprint 0 | 21 sep – 4 oct | Comprender el problema y a los usuarios (empatizar, definir, idear) | Cerrado |
| Sprint 1 | 5 – 18 oct | UX, planificación, ERS y entrega de la Actividad 1 (5.0/5.0) | Cerrado |
| Sprint 2 | 19 oct – 1 nov | Arquitectura de información, principios de diseño, layouts y protocolo de pruebas | Cerrado |
| Sprint 3 | 2 – 15 nov | Entrega 2: prototipo en Figma, UI kit y pruebas de usabilidad | Cerrado |
| Entrega 3 | — | MVP codificado (HU-01 a HU-08), pruebas y despliegue | Completado |

## Entrega 2: prototipo

1. **Arquitectura de la información:** inventario de contenidos, mapa del sitio, rutas por rol y nomenclatura.
2. **Principios de diseño:** heurísticas de Nielsen, WCAG 2.1 nivel AA, jerarquía visual.
3. **Layouts genéricos y wireframes:** retícula, puntos de ruptura y doce pantallas (P1–P12) en baja fidelidad.
4. **UI kit:** paleta con contraste verificado, tipografía, botones, componentes, iconografía y espaciado.
5. **Prototipo de alta fidelidad:** flujo del propietario y del proveedor, estados de error y carga, versión móvil y navegación enlazada.
6. **Pruebas de usabilidad y accesibilidad:** tareas T1–T4, poblaciones S1–S4, métricas (éxito, tiempo, errores) y cuestionario SUS.

### Pantallas del prototipo

| Código | Pantalla | Rol | Historia |
|---|---|---|---|
| P1 | Inicio público y selección de rol | Ambos | HU-01 |
| P2 | Registro diferenciado por rol | Ambos | HU-01 |
| P3 | Inicio de sesión | Ambos | HU-01 |
| P4 | Catálogo con filtro por especie | Propietario | HU-03 |
| P5 | Catálogo sin resultados | Propietario | HU-03 |
| P6 | Ficha de detalle del proveedor | Propietario | HU-04 |
| P7 | Solicitud de reserva | Propietario | HU-05 |
| P8 | Solicitud enviada | Propietario | HU-05 |
| P9 | Mis solicitudes y su estado | Propietario | HU-08 |
| P10 | Publicación de servicio | Proveedor | HU-02 |
| P11 | Agenda de solicitudes recibidas | Proveedor | HU-06 |
| P12 | Confirmar o rechazar una solicitud | Proveedor | HU-07 |

## Entrega 3: MVP

Aplicación de una sola página (SPA) con dos perfiles: **propietario** y **proveedor**.

### Tecnologías

| Área | Herramienta |
|---|---|
| Lenguaje | TypeScript |
| Interfaz | React 19 |
| Empaquetador | Vite |
| Rutas | React Router |
| Tipografía | Poppins (`@fontsource/poppins`) |
| Pruebas | Vitest + Testing Library (jsdom) |
| Análisis estático | oxlint |
| Despliegue | Vercel |
| Entorno de desarrollo | Visual Studio Code |

> Los datos se guardan en el `localStorage` del navegador (sin servidor ni base de datos).
> La arquitectura queda lista para conectar un backend: solo cambia la capa de servicios.

### Funcionalidades por historia de usuario

| Historia | Funcionalidad |
|---|---|
| HU-01 | Registro, inicio de sesión y recuperación de contraseña por rol |
| HU-02 | Publicación y edición de servicios (borrador o publicado) |
| HU-03 | Catálogo de proveedores con filtro por especie |
| HU-04 | Ficha de detalle del proveedor y sus servicios |
| HU-05 | Solicitud de reserva (calendario, horario y mascota) |
| HU-06 | Agenda del proveedor (lista, semanal y confirmadas) |
| HU-07 | Confirmar o rechazar una solicitud (el rechazo exige motivo) |
| HU-08 | Seguimiento del estado de las solicitudes del propietario |

### Reglas de negocio

- Una solicitud nace *Pendiente* y no bloquea el horario.
- Al confirmar, la franja queda bloqueada para todo el proveedor.
- Al rechazar es obligatorio un motivo y la franja vuelve a quedar libre.
- Una mascota o un servicio con reservas pendientes o confirmadas no se puede eliminar.
- Un borrador solo exige nombre; para publicar hacen falta precio, especies, días y horario.
- Los borradores no aparecen en el catálogo público.

### Arquitectura

```text
COMPONENTE → HOOK → SERVICE → FUENTE DE DATOS (hoy localStorage, mañana HTTP)
```

```text
.
├── doc/                     # Documentación técnica e informe de cobertura
├── public/img/              # Logo e imágenes de los proveedores
├── src/
│   ├── components/          # Componentes por área (auth, catalogo, reservas, proveedor, propietario, comunes, layout)
│   ├── pages/               # Pantallas que unen hooks con componentes
│   ├── hooks/               # Estados de carga/error y operaciones (useRecurso, useAuth, useAgenda...)
│   ├── services/            # Reglas de negocio y acceso a datos (async)
│   ├── types/               # Interfaces: Usuario, Mascota, Proveedor, Servicio, Reserva
│   ├── data/                # Datos de demostración
│   ├── styles/              # tokens.css (paleta del UI kit) y app.css
│   ├── test/                # Configuración y utilidades de pruebas
│   ├── App.tsx              # Mapa de rutas (públicas, propietario, proveedor)
│   └── main.tsx             # Punto de entrada
├── index.html
├── vercel.json              # Configuración del despliegue en Vercel
├── vite.config.ts           # Vite + Vitest + umbrales de cobertura
└── package.json
```

## Cómo ejecutar el proyecto

Requisitos: Node.js 20 o superior.

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compila para producción en dist/
npm run preview    # sirve la compilación localmente
npm run lint       # análisis estático
```

### Cuentas de demostración

Contraseña de todas: `petcare12345`.

| Rol | Correo |
|---|---|
| Propietario | `ana.garcia@correo.es` |
| Proveedor | `agenda@olmo.es` |

El pie de página incluye «Restablecer datos de demostración».

## Pruebas

```bash
npm test                  # modo interactivo
npm run test:run          # una sola ejecución
npm run test:coverage     # con informe de cobertura
```

- **Unitarias:** servicios, hooks y almacenamiento.
- **De componentes:** formularios, tarjetas, calendario, modales y páginas (Testing Library).
- **Cobertura:** umbral mínimo de 85 % por archivo; resultado global cercano al 99 % (ver [`doc/informe-cobertura.md`](doc/informe-cobertura.md)).
- **Usabilidad:** tareas T1–T4 con el prototipo (métricas de éxito, tiempo, errores y SUS).

## Despliegue en Vercel

1. Importar el repositorio en [vercel.com](https://vercel.com) (el *framework preset* se detecta como Vite).
2. Comando de build: `npm run build`. Carpeta de salida: `dist`.
3. `vercel.json` redirige todas las rutas a `index.html`, necesario para que React Router funcione al recargar la página o abrir un enlace directo (por ejemplo `/servicios`).

## Flujo de trabajo en Git

- `main`: versión estable y entregable.
- `dev-heidy` y `dev-laura`: una rama por integrante.
- Los cambios se integran a `main` mediante Pull Request.
