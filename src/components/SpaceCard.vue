<script setup>
import { computed } from 'vue'

const props = defineProps({
  espacio: { type: Object, required: true },
  seleccionado: { type: String, default: null }, // id del horario elegido
})
const emit = defineEmits(['elegir'])

const libres = computed(() => props.espacio.horarios.filter((h) => h.disponible).length)
</script>

<template>
  <article class="card">
    <header>
      <h3>{{ espacio.nombre }}</h3>
      <span class="badge" :class="libres ? 'badge--ok' : 'badge--off'">
        {{ libres ? `${libres} libre${libres > 1 ? 's' : ''}` : 'Sin cupos' }}
      </span>
    </header>
    <p class="meta">{{ espacio.tipo }} · {{ espacio.ubicacion }} · hasta {{ espacio.capacidad }} personas</p>
    <ul class="tags">
      <li v-for="e in espacio.equipo" :key="e">{{ e }}</li>
    </ul>

    <ul class="slots">
      <li v-for="h in espacio.horarios" :key="h.id">
        <button
          class="slot"
          :class="{ 'slot--active': seleccionado === h.id }"
          :disabled="!h.disponible"
          :aria-pressed="seleccionado === h.id"
          @click="emit('elegir', { espacio, horario: h })"
        >
          <span>{{ h.fecha }}</span>
          <strong>{{ h.hora }}</strong>
          <em v-if="!h.disponible">Ocupado</em>
        </button>
      </li>
    </ul>
  </article>
</template>
