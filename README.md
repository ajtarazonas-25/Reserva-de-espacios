# Sistema de reserva de espacios/citas

Aplicación web en **Vue 3 + Vite** que lista espacios disponibles, permite reservar un horario con formulario validado y muestra la confirmación.

## Descripción funcional
- **Listado de espacios** cargado de forma asíncrona desde `public/data/espacios.json` (`fetch` + `async/await`).
- **Filtros**: búsqueda por nombre, tipo de espacio y "solo con horarios libres".
- **Reserva**: al elegir un horario libre se abre un formulario con validación (nombre, correo, personas ≤ capacidad).
- **Envío asíncrono simulado** con estados: enviando, error (opción "Simular fallo") y confirmación con código.
- **Estados de interfaz**: cargando, error (con reintento), sin resultados y datos cargados.

## Tecnologías
Vue 3 (Composition API, `<script setup>`), Vite, CSS responsive, JSON como modelo de datos, Git.

## Estructura
```
src/
  assets/       estilos globales
  components/   SpaceCard, SpaceFilters, BookingForm, StatusMessage
  services/     api.js (fetch y envío simulado)
  views/        ReservasView.vue (estado principal)
public/data/    espacios.json
```

## Instalación y ejecución
```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # build de producción
npm run preview
```

## Guía para la sustentación
- **Arquitectura**: la vista orquesta el estado; los componentes son reutilizables y se comunican por props (hacia abajo) y eventos `emit` (hacia arriba); `services/api.js` aísla el acceso a datos.
- **Consumo asíncrono**: `getEspacios()` usa `fetch` con `async/await` y `try/catch`; se simula latencia con una promesa.
- **Estados**: `estado = loading | error | ready` + computed `filtrados` para el caso "sin datos".
- **Decisiones**: validación con `computed` reactivo, `v-for`/`v-if` para renderizado cíclico/condicional, `aria-*` y HTML semántico para accesibilidad.

## Git sugerido
```bash
git init
git add . && git commit -m "feat: estructura inicial con Vue y Vite"
```
