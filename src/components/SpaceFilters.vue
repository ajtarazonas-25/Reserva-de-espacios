<script setup>
defineProps({
  tipos: { type: Array, required: true },
  busqueda: String,
  tipo: String,
  soloLibres: Boolean,
})
defineEmits(['update:busqueda', 'update:tipo', 'update:soloLibres', 'limpiar'])
</script>

<template>
  <form class="filters" role="search" @submit.prevent>
    <label>
      Buscar
      <input type="search" placeholder="Nombre del espacio" :value="busqueda"
             @input="$emit('update:busqueda', $event.target.value)" />
    </label>
    <label>
      Tipo
      <select :value="tipo" @change="$emit('update:tipo', $event.target.value)">
        <option value="">Todos</option>
        <option v-for="t in tipos" :key="t" :value="t">{{ t }}</option>
      </select>
    </label>
    <label class="check">
      <input type="checkbox" :checked="soloLibres" @change="$emit('update:soloLibres', $event.target.checked)" />
      Solo con horarios libres
    </label>
    <button
      v-if="busqueda || tipo || soloLibres"
      type="button"
      class="btn btn--ghost"
      @click="$emit('limpiar')"
    >
      Limpiar filtros
    </button>
  </form>
</template>
