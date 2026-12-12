import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { proveedoresIniciales } from '../data/proveedoresIniciales'

const VENTAJAS = [
  {
    titulo: 'Todo en un solo lugar',
    texto: 'Veterinarias, peluquerías y guarderías publican sus servicios con precio, horario y especies atendidas. Ya no hace falta preguntar por mensajes uno por uno.',
  },
  {
    titulo: 'Pensado para todas las especies',
    texto: 'Perros y gatos, pero también roedores y aves. El filtro por especie muestra solo a quienes atienden a tu mascota.',
  },
  {
    titulo: 'Reservas claras para ambas partes',
    texto: 'El dueño envía la solicitud y el proveedor la confirma o la rechaza con un motivo. Los dos ven el mismo estado en todo momento.',
  },
]

const CATEGORIAS = [
  { titulo: 'Clínica veterinaria', texto: 'Consultas generales, vacunación, desparasitación y bienestar para pequeños mamíferos.', foto: '/img/proveedor-olmo.jpg' },
  { titulo: 'Peluquería y baño', texto: 'Baño, corte, cepillado y cuidado del manto con profesionales del cuidado estético.', foto: '/img/proveedor-mimo.jpg' },
  { titulo: 'Guardería de día', texto: 'Espacios de juego y descanso mientras cumples tu jornada, con horarios publicados.', foto: '/img/proveedor-patio.jpg' },
]

const PASOS = [
  { numero: '1', titulo: 'Explora por especie', texto: 'Elige la especie de tu mascota y compara proveedores, servicios, precios y horarios.' },
  { numero: '2', titulo: 'Solicita la reserva', texto: 'Escoge el servicio, tu mascota, la fecha y una franja libre. La solicitud queda pendiente.' },
  { numero: '3', titulo: 'Recibe la respuesta', texto: 'El proveedor confirma o rechaza con motivo, y tú lo ves al instante en «Mis solicitudes».' },
]

const BENEFICIOS_PROVEEDOR = [
  'Publica tu catálogo con precios, duración y especies que atiendes.',
  'Recibe todas las solicitudes en una sola agenda, sin depender de mensajes sueltos.',
  'Confirma o rechaza cada solicitud; si rechazas, el dueño conoce el motivo.',
  'Al confirmar, la franja se bloquea y se evitan las citas cruzadas.',
]

const PREGUNTAS = [
  {
    pregunta: '¿Necesito una cuenta para ver los servicios?',
    respuesta: 'No. El catálogo es público. Necesitas una cuenta de propietario solo para registrar a tu mascota y enviar solicitudes de reserva.',
  },
  {
    pregunta: '¿Qué pasa después de enviar una solicitud?',
    respuesta: 'Queda «Pendiente» hasta que el proveedor la revise. Si la confirma, la franja queda reservada; si la rechaza, verás el motivo y podrás elegir otro horario.',
  },
  {
    pregunta: 'Tengo un hámster o un ave, ¿me sirve PetCare?',
    respuesta: 'Sí. Usa el filtro por especie del catálogo y verás solo a los proveedores que atienden a roedores o aves.',
  },
  {
    pregunta: 'Soy proveedor, ¿cómo publico mis servicios?',
    respuesta: 'Regístrate como proveedor, completa tu perfil y publica cada servicio. Puedes guardarlo como borrador: no aparece en el catálogo hasta que lo publiques.',
  },
  {
    pregunta: '¿Cómo se tratan mis datos?',
    respuesta: 'Seguimos los principios de la Ley 1581 de 2012. En esta versión de demostración los datos se guardan solo en tu navegador y las contraseñas nunca se guardan en texto plano.',
  },
  {
    pregunta: '¿Puedo probar PetCare sin registrarme?',
    respuesta: 'Sí. En «Iniciar sesión» encontrarás el acceso de demostración para entrar como propietaria o como proveedor con datos de ejemplo.',
  },
]

/** Landing page: presenta PetCare como intermediario entre dueños de mascotas y proveedores. */
export function InicioPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash === '') return
    document.getElementById(hash.slice(1))?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
  }, [hash])

  return (
    <div className="landing">
      <section id="conoce" className="landing__heroe" aria-labelledby="titulo-heroe">
        <div className="heroe__texto">
          <p className="sobretitulo">Plataforma de servicios para mascotas</p>
          <h1 id="titulo-heroe">El punto de encuentro entre quienes aman a sus mascotas y quienes las cuidan</h1>
          <p className="heroe__bajada">
            PetCare conecta a dueños de mascotas con veterinarias, peluquerías y guarderías. Tú buscas por especie, comparas y
            solicitas la reserva en línea; el proveedor la recibe en su agenda y te responde.
          </p>
          <div className="inicio__acciones">
            <Link to="/servicios" className="boton boton--primario">Explorar servicios</Link>
            <Link to="/registro?rol=proveedor" className="boton boton--secundario">Soy proveedor</Link>
          </div>
          <ul className="heroe__chips" aria-label="Lo que puedes hacer">
            <li>Filtro por especie</li>
            <li>Reserva en línea</li>
            <li>Agenda sin cruces</li>
          </ul>
        </div>
        <div className="marco heroe__imagen">
          <img src="/img/hero-mascotas.jpg" alt="Un gatito y un cachorro durmiendo juntos sobre una manta" />
        </div>
      </section>

      <section className="landing__seccion" aria-labelledby="titulo-conoce">
        <div className="seccion__intro">
          <p className="sobretitulo">Conoce PetCare</p>
          <h2 id="titulo-conoce">Un intermediario de confianza entre la oferta y la demanda</h2>
          <p className="texto-suave">
            En Colombia, el 67 % de los hogares ya son pet friendly (Pet Food Institute, 2026), pero muchos servicios independientes
            todavía se gestionan por mensajería y recomendaciones. PetCare ordena esa oferta en un catálogo y una agenda compartida.
          </p>
        </div>
        <div className="rejilla">
          {VENTAJAS.map((v) => (
            <article key={v.titulo} className="tarjeta tarjeta--lila ventaja">
              <h3>{v.titulo}</h3>
              <p>{v.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="servicios" className="landing__seccion" aria-labelledby="titulo-servicios">
        <div className="seccion__intro">
          <p className="sobretitulo">Servicios</p>
          <h2 id="titulo-servicios">Cuidados para cada momento de tu mascota</h2>
        </div>
        <div className="rejilla">
          {CATEGORIAS.map((c) => (
            <article key={c.titulo} className="categoria">
              <img src={c.foto} alt="" className="categoria__foto" />
              <div className="categoria__cuerpo">
                <h3>{c.titulo}</h3>
                <p className="texto-suave">{c.texto}</p>
              </div>
            </article>
          ))}
        </div>
        <h3 className="destacados__titulo">Proveedores en PetCare</h3>
        <ul className="destacados">
          {proveedoresIniciales.map((p) => (
            <li key={p.id}>
              <Link to={`/servicios/${p.id}`} className="destacado">
                <img src={p.foto} alt="" />
                <span>
                  <strong>{p.nombreComercial}</strong>
                  <small>{p.tipoAtencion}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="acciones">
          <Link to="/servicios" className="boton boton--primario">Ver todo el catálogo</Link>
        </div>
      </section>

      <section id="como-funciona" className="landing__seccion" aria-labelledby="titulo-como">
        <div className="seccion__intro">
          <p className="sobretitulo">Cómo funciona</p>
          <h2 id="titulo-como">Reservar toma tres pasos</h2>
        </div>
        <ol className="pasos">
          {PASOS.map((p) => (
            <li key={p.numero} className="paso">
              <span className="paso__numero" aria-hidden="true">{p.numero}</span>
              <h3>{p.titulo}</h3>
              <p className="texto-suave">{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="proveedores" className="landing__seccion landing__proveedores" aria-labelledby="titulo-proveedores">
        <div className="proveedores__texto">
          <p className="sobretitulo">Para proveedores</p>
          <h2 id="titulo-proveedores">¿Tienes una veterinaria, peluquería o guardería?</h2>
          <p className="texto-suave">Llega a más dueños de mascotas y organiza tus citas desde un solo panel.</p>
          <ul className="beneficios">
            {BENEFICIOS_PROVEEDOR.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="inicio__acciones">
            <Link to="/registro?rol=proveedor" className="boton boton--primario">Registrar mi negocio</Link>
            <Link to="/login?rol=proveedor" className="boton boton--secundario">Acceso profesional</Link>
          </div>
        </div>
        <div className="marco">
          <img src="/img/proveedor-nido.jpg" alt="Veterinaria auscultando a un perro sobre la mesa de consulta" />
        </div>
      </section>

      <section id="ayuda" className="landing__seccion" aria-labelledby="titulo-ayuda">
        <div className="seccion__intro">
          <p className="sobretitulo">Ayuda</p>
          <h2 id="titulo-ayuda">Preguntas frecuentes</h2>
        </div>
        <div className="preguntas">
          {PREGUNTAS.map((p) => (
            <details key={p.pregunta} className="pregunta">
              <summary>{p.pregunta}</summary>
              <p>{p.respuesta}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="landing__cierre" aria-labelledby="titulo-cierre">
        <h2 id="titulo-cierre">Más tiempo juntos. Menos preocupaciones.</h2>
        <p>Crea tu cuenta y encuentra el próximo cuidado de tu mascota.</p>
        <div className="inicio__acciones">
          <Link to="/registro" className="boton boton--blanco">Crear una cuenta</Link>
          <Link to="/login" className="boton boton--contorno">Iniciar sesión</Link>
        </div>
      </section>
    </div>
  )
}
