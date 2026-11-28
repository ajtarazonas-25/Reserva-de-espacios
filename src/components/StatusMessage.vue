<script setup>
defineProps({
  tipo: { type: String, default: 'info' }, // loading | error | empty | info
  titulo: { type: String, required: true },
})
defineEmits(['reintentar'])
</script>

<template>
  <div class="status" :class="`status--${tipo}`" :role="tipo === 'error' ? 'alert' : 'status'">
    <span v-if="tipo === 'loading'" class="spinner" aria-hidden="true"></span>
    <strong>{{ titulo }}</strong>
    <p v-if="$slots.default"><slot /></p>
    <button v-if="tipo === 'error'" class="btn btn--ghost" @click="$emit('reintentar')">Reintentar</button>
  </div>
</template>
