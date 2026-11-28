// Capa de servicios: toda la comunicación asíncrona vive aquí.
const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** Carga la disponibilidad desde un JSON servido (podría ser una API pública). */
export async function getEspacios() {
  await esperar(900) // simula latencia de red
  const res = await fetch(`${import.meta.env.BASE_URL}data/espacios.json`)
  if (!res.ok) throw new Error(`No se pudo cargar la disponibilidad (HTTP ${res.status}).`)
  return res.json()
}

/** Simula el envío de la reserva a un servidor. */
export async function enviarReserva(datos, { forzarError = false } = {}) {
  await esperar(1300)
  if (forzarError) throw new Error('El servidor no pudo procesar la reserva. Inténtalo de nuevo.')
  const codigo = 'RES-' + Math.random().toString(36).slice(2, 8).toUpperCase()
  return { ...datos, codigo }
}
