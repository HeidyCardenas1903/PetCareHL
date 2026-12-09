/** Recuadro "Un cuidado, una solicitud": explica que la reserva no queda confirmada al enviarla. */
export function PanelSolicitud() {
  return (
    <aside className="tarjeta tarjeta--lila formulario" aria-label="Cómo se reserva">
      <h2>Un cuidado, una solicitud</h2>
      <p>Elige el servicio, tu mascota y una franja disponible. El proveedor revisará la solicitud antes de confirmarla.</p>
      <p className="texto-suave">La reserva no queda confirmada al enviarla. Puedes seguir su estado en «Mis solicitudes».</p>
      <p className="texto-suave">Proveedor ficticio · Fotografía ilustrativa · Precios orientativos.</p>
    </aside>
  )
}
