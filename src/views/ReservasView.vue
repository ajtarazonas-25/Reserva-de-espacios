<script setup>
import { ref, computed, onMounted } from 'vue'
import { getEspacios } from '../services/api'
import SpaceCard from '../components/SpaceCard.vue'
import SpaceFilters from '../components/SpaceFilters.vue'
import BookingForm from '../components/BookingForm.vue'
import StatusMessage from '../components/StatusMessage.vue'

const espacios = ref([])
const estado = ref('loading') // loading | error | ready
const mensajeError = ref('')

const busqueda = ref('')
const tipo = ref('')
const soloLibres = ref(false)

const seleccion = ref(null) // { espacio, horario }
const confirmacion = ref(null)

async function cargar() {
  estado.value = 'loading'
  try {
    espacios.value = await getEspacios()
    estado.value = 'ready'
  } catch (err) {
    mensajeError.value = err.message
    estado.value = 'error'
  }
}
onMounted(cargar)

const tipos = computed(() => [...new Set(espacios.value.map((e) => e.tipo))])

const filtrados = computed(() =>
  espacios.value.filter((e) =>
    e.nombre.toLowerCase().includes(busqueda.value.toLowerCase()) &&
    (!tipo.value || e.tipo === tipo.value) &&
    (!soloLibres.value || e.horarios.some((h) => h.disponible)),
  ),
)

function elegir(sel) {
  confirmacion.value = null
  seleccion.value = sel
}

function limpiarFiltros() {
  busqueda.value = ''
  tipo.value = ''
  soloLibres.value = false
}

function reservaConfirmada(reserva) {
  // Marca el horario como ocupado en el estado local
  const espacio = espacios.value.find((e) => e.id === reserva.espacioId)
  const horario = espacio?.horarios.find((h) => h.id === reserva.horarioId)
  if (horario) horario.disponible = false
  confirmacion.value = reserva
  seleccion.value = null
}
</script>

<template>
  <section v-if="confirmacion" class="confirm" role="status">
    <h2>Reserva confirmada</h2>
    <p>
      <strong>{{ confirmacion.espacio }}</strong> · {{ confirmacion.fecha }} · {{ confirmacion.hora }}<br />
      A nombre de {{ confirmacion.nombre }} ({{ confirmacion.personas }} personas).
    </p>
    <p class="code">Código: {{ confirmacion.codigo }}</p>
    <button class="btn" @click="confirmacion = null">Hacer otra reserva</button>
  </section>

  <BookingForm
    v-if="seleccion"
    :key="seleccion.horario.id"
    :espacio="seleccion.espacio"
    :horario="seleccion.horario"
    @confirmada="reservaConfirmada"
    @cancelar="seleccion = null"
  />

  <StatusMessage v-if="estado === 'loading'" tipo="loading" titulo="Cargando disponibilidad…" />

  <StatusMessage v-else-if="estado === 'error'" tipo="error" titulo="No pudimos cargar los espacios" @reintentar="cargar">
    {{ mensajeError }}
  </StatusMessage>

  <template v-else>
    <SpaceFilters
      v-model:busqueda="busqueda"
      v-model:tipo="tipo"
      v-model:solo-libres="soloLibres"
      :tipos="tipos"
      @limpiar="limpiarFiltros"
    />

    <p class="meta">Mostrando {{ filtrados.length }} de {{ espacios.length }} espacios</p>

    <StatusMessage v-if="!filtrados.length" tipo="empty" titulo="Sin resultados">
      Ningún espacio coincide con los filtros. Prueba quitar alguno.
    </StatusMessage>

    <section v-else class="grid" aria-label="Espacios disponibles">
      <SpaceCard
        v-for="e in filtrados"
        :key="e.id"
        :espacio="e"
        :seleccionado="seleccion?.espacio.id === e.id ? seleccion.horario.id : null"
        @elegir="elegir"
      />
    </section>
  </template>
</template>