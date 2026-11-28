<script setup>
import { reactive, ref, computed } from 'vue'
import { enviarReserva } from '../services/api'

const props = defineProps({
  espacio: { type: Object, required: true },
  horario: { type: Object, required: true },
})
const emit = defineEmits(['confirmada', 'cancelar'])

const form = reactive({ nombre: '', email: '', personas: 1, notas: '' })
const forzarError = ref(false)
const intentado = ref(false)
const estado = ref('idle') // idle | enviando | error
const errorServidor = ref('')

const errores = computed(() => {
  const e = {}
  if (form.nombre.trim().length < 3) e.nombre = 'Escribe tu nombre completo (mínimo 3 letras).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Ingresa un correo válido, por ejemplo nombre@correo.com.'
  if (!Number.isInteger(form.personas) || form.personas < 1 || form.personas > props.espacio.capacidad)
    e.personas = `Indica entre 1 y ${props.espacio.capacidad} personas.`
  return e
})

async function enviar() {
  intentado.value = true
  if (Object.keys(errores.value).length) return
  estado.value = 'enviando'
  errorServidor.value = ''
  try {
    const reserva = await enviarReserva(
      { espacioId: props.espacio.id, espacio: props.espacio.nombre, horarioId: props.horario.id,
        fecha: props.horario.fecha, hora: props.horario.hora, ...form },
      { forzarError: forzarError.value },
    )
    emit('confirmada', reserva)
  } catch (err) {
    estado.value = 'error'
    errorServidor.value = err.message
  }
}
</script>

<template>
  <section class="booking" aria-labelledby="titulo-reserva">
    <h2 id="titulo-reserva">Reservar {{ espacio.nombre }}</h2>
    <p class="meta">{{ horario.fecha }} · {{ horario.hora }}</p>

    <form novalidate @submit.prevent="enviar">
      <label>
        Nombre completo
        <input v-model.trim="form.nombre" type="text" autocomplete="name" :aria-invalid="intentado && !!errores.nombre" />
        <small v-if="intentado && errores.nombre" class="error">{{ errores.nombre }}</small>
      </label>

      <label>
        Correo electrónico
        <input v-model.trim="form.email" type="email" autocomplete="email" :aria-invalid="intentado && !!errores.email" />
        <small v-if="intentado && errores.email" class="error">{{ errores.email }}</small>
      </label>

      <label>
        Número de personas
        <input v-model.number="form.personas" type="number" min="1" :max="espacio.capacidad" :aria-invalid="intentado && !!errores.personas" />
        <small v-if="intentado && errores.personas" class="error">{{ errores.personas }}</small>
      </label>

      <label>
        Notas (opcional)
        <textarea v-model="form.notas" rows="3"></textarea>
      </label>

      <label class="check">
        <input v-model="forzarError" type="checkbox" />
        Simular fallo del servidor (para probar el estado de error)
      </label>

      <p v-if="estado === 'error'" class="error" role="alert">{{ errorServidor }}</p>

      <div class="actions">
        <button type="button" class="btn btn--ghost" :disabled="estado === 'enviando'" @click="emit('cancelar')">Cancelar</button>
        <button type="submit" class="btn" :disabled="estado === 'enviando'">
          {{ estado === 'enviando' ? 'Enviando reserva…' : 'Confirmar reserva' }}
        </button>
      </div>
    </form>
  </section>
</template>
