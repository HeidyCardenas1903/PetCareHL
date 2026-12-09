import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { Mensaje } from '../components/comunes/Mensaje'
import { FormularioMascota } from '../components/propietario/FormularioMascota'
import { TarjetaMascota } from '../components/propietario/TarjetaMascota'
import { useMascotas } from '../hooks/useMascotas'
import { useSesion } from '../hooks/useSesion'
import type { DatosMascota, Mascota } from '../types/mascota'

export function MisMascotasPage() {
  const { usuario } = useSesion()
  const { mascotas, cargando, error, crear, actualizar, eliminar } = useMascotas(usuario?.id ?? '')
  const [formulario, setFormulario] = useState<'cerrado' | 'nueva' | Mascota>('cerrado')
  const [aviso, setAviso] = useState<string | null>(null)

  async function guardar(datos: DatosMascota) {
    const r = typeof formulario === 'object' ? await actualizar(formulario.id, datos) : await crear(datos)
    if (r.ok) setFormulario('cerrado')
    return r
  }

  async function borrar(m: Mascota) {
    if (!window.confirm(`¿Eliminar a ${m.nombre}?`)) return
    const r = await eliminar(m.id)
    setAviso(r.ok ? null : r.error)
  }

  return (
    <section className="contenido--estrecho" style={{ margin: '0 auto' }}>
      <div className="pagina__intro">
        <h1>Mis mascotas</h1>
        <p className="texto-suave">Estas mascotas están disponibles al solicitar una reserva.</p>
      </div>
      {(error || aviso) && <Mensaje tipo="error">{error ?? aviso}</Mensaje>}
      {formulario !== 'cerrado' && <FormularioMascota key={typeof formulario === 'object' ? formulario.id : 'nueva'} inicial={typeof formulario === 'object' ? formulario : undefined} onGuardar={guardar} onCancelar={() => setFormulario('cerrado')} />}
      {cargando ? (
        <p className="texto-suave">Cargando mascotas…</p>
      ) : mascotas.length === 0 ? (
        <EstadoVacio titulo="Aún no tienes mascotas" texto="Registra a tu mascota para poder solicitar reservas." />
      ) : (
        <ul className="lista" style={{ marginTop: 16 }}>{mascotas.map((m) => <TarjetaMascota key={m.id} mascota={m} onEditar={setFormulario} onEliminar={(x) => void borrar(x)} />)}</ul>
      )}
      <div className="acciones">
        <button type="button" className="boton boton--primario" onClick={() => { setAviso(null); setFormulario('nueva') }}>Registrar mascota</button>
        <Link to="/servicios" className="boton boton--secundario">Buscar servicios</Link>
        <Link to="/propietario/perfil" className="boton boton--secundario">Volver a mi perfil</Link>
      </div>
    </section>
  )
}
