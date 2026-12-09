import { FiltroEspecies } from '../components/catalogo/FiltroEspecies'
import { ListaCatalogo } from '../components/catalogo/ListaCatalogo'
import { Mensaje } from '../components/comunes/Mensaje'
import { useCatalogo } from '../hooks/useCatalogo'
import { ETIQUETA_ESPECIE } from '../types/mascota'

export function CatalogoPage() {
  const { items, filtro, setFiltro, cargando, error } = useCatalogo()
  const n = items.length
  return (
    <section>
      <div className="pagina__intro">
        <p className="sobretitulo">Explora los cuidados</p>
        <h1>Encuentra su próximo cuidado</h1>
        <p className="texto-suave">Compara servicios veterinarios, peluquería y guardería según tu mascota.</p>
      </div>
      <p className="formulario__etiqueta">¿Para quién buscas un servicio?</p>
      <FiltroEspecies filtro={filtro} onCambiar={setFiltro} />
      {error && <Mensaje tipo="error">{error}</Mensaje>}
      {cargando ? (
        <p className="texto-suave">Cargando proveedores…</p>
      ) : (
        <>
          <p className="catalogo__resumen" aria-live="polite">
            <span>{filtro === 'todas' ? `${n} ${n === 1 ? 'proveedor disponible' : 'proveedores disponibles'}` : n === 0 ? `Sin resultados para ${ETIQUETA_ESPECIE[filtro].toLowerCase()}` : `Atención para ${ETIQUETA_ESPECIE[filtro].toLowerCase()}`}</span>
            <span>Precios orientativos EUR</span>
          </p>
          <ListaCatalogo items={items} filtro={filtro} onVerTodas={() => setFiltro('todas')} />
        </>
      )}
      <p className="texto-suave" style={{ marginTop: 24 }}>Proveedores ficticios y fotografías ilustrativas. Los importes no son tarifas verificadas de negocios reales.</p>
    </section>
  )
}
