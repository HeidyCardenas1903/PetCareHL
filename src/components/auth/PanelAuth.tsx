import { Link } from 'react-router-dom'

interface PanelAuthProps {
  titulo: string
  texto: string
  textoBoton: string
  a: string
}

/** Columna derecha de las pantallas de acceso: logo y foto dentro del marco lila. */
export function PanelAuth({ titulo, texto, textoBoton, a }: PanelAuthProps) {
  return (
    <aside className="auth__lateral">
      <img className="auth__logo" src="/img/logo-petcare.png" alt="PetCare" />
      <div className="marco">
        <img src="/img/hero-mascotas.jpg" alt="Un gatito y un cachorro durmiendo juntos sobre una manta" />
        <div className="marco__texto">
          <h2>{titulo}</h2>
          <p className="texto-suave">{texto}</p>
          <Link to={a} className="boton boton--primario boton--pequeno">
            {textoBoton}
          </Link>
        </div>
      </div>
    </aside>
  )
}
