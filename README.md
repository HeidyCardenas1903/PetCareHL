# PetCare

Aplicación web para la gestión de servicios de cuidado de mascotas (línea de proyecto B).
Curso **Análisis y Diseño de Sistemas (ISV22340)** – Corporación Universitaria Iberoamericana.
Docente: Tatiana Lizbeth Cabrera Vargas.

> La Actividad 1 (identificación del proyecto) se conserva sin cambios en su repositorio y tablero originales.
> Este repositorio reúne el trabajo **desde la Entrega 2**.

## Equipo

| Integrante | Responsabilidad |
|---|---|
| Heidy Viviana Cárdenas Soler | Diseño visual, UI kit, wireframes, prototipos de baja y alta fidelidad, navegación en Figma |
| Laura Valentina Ñustes Contento | Pruebas de usabilidad y accesibilidad, documentación, normas APA y entrega |

## Gestión del proyecto

- Tablero Jira (Scrum): https://hvcardenas2005.atlassian.net/jira/software/projects/PC2/boards/1

| Sprint | Fechas (2026) | Objetivo | Estado |
|---|---|---|---|
| Sprint 0 | 21 sep – 4 oct | Comprender el problema y a los usuarios (empatizar, definir, idear) | Cerrado |
| Sprint 1 | 5 – 18 oct | UX, planificación, ERS y entrega de la Actividad 1 (5.0/5.0) | Cerrado |
| Sprint 2 | 19 oct – 1 nov | Arquitectura de información, principios de diseño, layouts y protocolo de pruebas | Cerrado |
| Sprint 3 | 2 – 15 nov | Entrega 2 (8 nov): prototipo en Figma, UI kit y pruebas de usabilidad | En curso |
| Backlog | — | Entrega 3: MVP codificado (HU-01 a HU-08) | Por hacer |

## Prototipo del proyecto (8 de noviembre de 2026)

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

### Enlaces

- Prototipo en Figma:(https://www.figma.com/design/QhTeFKiblhf06GUTGNbjHL/PetCare---Heidy-Laura?node-id=1-5&t=gaxLHefcfKA6L39Q-1)
- Tablero Jira (Scrum): https://hvcardenas2005.atlassian.net/jira/software/projects/PC2/boards/1
- 
## Entrega 3 – MVP (proyección)

- Cliente: HTML, CSS y JavaScript.
- Servidor: Node.js con Express.
- Base de datos: MySQL.
- Historias: HU-01 a HU-08 (ver Jira, épica "Entrega 3 – MVP codificado").

## Entrega 3 – MVP (proyección)

- Cliente: HTML, CSS y JavaScript.
- Servidor: Node.js con Express.
- Base de datos: MySQL.
- Historias: HU-01 a HU-08 (ver Jira, épica "Entrega 3 – MVP codificado").

## Entrega 3 – MVP (proyección)

- **Entorno de desarrollo:** Visual Studio Code (VS Code)
- **Cliente:** HTML, CSS y JavaScript nativo.
- **Servidor:** Node.js (con Express).
- **Base de datos:** MySQL.
- **Historias:** HU-01 a HU-08 (ver Jira, épica "Entrega 3 – MVP codificado").

### Arquitectura y Estructura del Código (Proyección)

Aunque la codificación del MVP está planificada para el tercer corte, el equipo ya definió la arquitectura y organización de los archivos del sistema para facilitar su desarrollo en Visual Studio Code:

```text
src/
│
├── frontend/                  # Cliente (Maquetación HTML/CSS/JS nativo)
│   ├── assets/                # Imágenes, iconos SVG y tipografías del UI Kit
│   ├── css/
│   │   ├── main.css           # Estilos globales y variables de color (paleta)
│   │   └── components.css     # Estilos de botones, tarjetas y formularios
│   ├── js/
│   │   ├── app.js             # Lógica general y navegación
│   │   ├── auth.js            # Validación de Login y Registro (HU-01)
│   │   └── bookings.js        # Lógica de reservas y agenda (HU-05 a HU-08)
│   └── pages/
│       ├── index.html         # Pantalla de inicio público (P1)
│       ├── dashboard-owner.html # Panel del propietario (P4-P9)
│       └── dashboard-provider.html # Panel del proveedor (P10-P12)
│
├── backend/                   # Servidor en Node.js + Express (Desarrollado en VS Code)
│   ├── server.js              # Punto de entrada del servidor
│   ├── routes/                # Endpoints de la API REST
│   ├── controllers/           # Lógica de negocio (reservas, usuarios)
│   ├── models/                # Esquemas de base de datos (MySQL)
│   └── package.json           # Dependencias del proyecto (Node.js)
│
├── database/
│   └── schema.sql             # Script de creación de tablas (MySQL)
│
└── .vscode/                   # Configuración del entorno de desarrollo (opcional)
    └── settings.json          # Reglas de formato y extensiones sugeridas

```
```
