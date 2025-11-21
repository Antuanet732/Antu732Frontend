<template>
  <q-page class="flex flex-center">
    <div class="q-pa-md" style="max-width: 400px">
      <div class="text-h5 q-mb-md text-center">
        <q-icon name="trending_up" class="q-mr-sm" />
        Conversión de Monedas
      </div>

      <q-input
        v-model.number="amount"
        label="Monto a convertir"
        type="number"
        filled
        class="q-mb-md"
      />

      <div class="row q-mb-md">
        <div class="col">
          <q-select
            v-model="fromCurrency"
            :options="currencyOptions"
            label="Desde"
            filled
            :loading="loadingCurrencies"
          />
        </div>
        <div class="col-auto self-center">
          <q-btn flat round icon="swap_horiz" @click="swapCurrencies" />
        </div>
        <div class="col">
          <q-select
            v-model="toCurrency"
            :options="currencyOptions"
            label="Hacia"
            filled
            :loading="loadingCurrencies"
          />
        </div>
      </div>

      <q-btn
        color="primary"
        label="Convertir"
        @click="convert"
        class="full-width"
        :loading="isConverting"
      />

      <div v-if="conversionResult" class="q-mt-md text-center text-h6">
        {{ conversionResult }}
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from 'boot/axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const amount = ref(100)
const fromCurrency = ref('USD')
const toCurrency = ref('EUR')
const currencyOptions = ref([])
const loadingCurrencies = ref(false)
const isConverting = ref(false)
const conversionResult = ref('')

const fetchCurrencies = async () => {
  loadingCurrencies.value = true
  try {
    const response = await api.get('api/Conversion/currencies')
    // CORRECTED: Convert the response object to an array of keys for the dropdown
    currencyOptions.value = Object.keys(response.data)
  } catch (error) {
    console.error('Error fetching currencies from backend:', error)
    $q.notify({
      color: 'negative',
      position: 'top',
      message: 'Error al cargar las monedas desde el servidor.',
      icon: 'report_problem'
    })
  }
  loadingCurrencies.value = false
}

onMounted(() => {
  fetchCurrencies()
})

const swapCurrencies = () => {
  const temp = fromCurrency.value
  fromCurrency.value = toCurrency.value
  toCurrency.value = temp
}

const convert = async () => {
  if (!amount.value || amount.value <= 0 || !fromCurrency.value || !toCurrency.value) {
    $q.notify({
      color: 'warning',
      message: 'Por favor, complete todos los campos.',
      icon: 'warning'
    })
    return
  }
  isConverting.value = true
  conversionResult.value = ''
  try {
    const response = await api.get('api/Conversion/convert', {
      params: {
        amount: amount.value,
        from: fromCurrency.value,
        to: toCurrency.value
      }
    })
    conversionResult.value = response.data
  } catch (error) {
    console.error('Error during conversion via backend:', error)
    $q.notify({
      color: 'negative',
      position: 'top',
      message: 'Error al realizar la conversión.',
      icon: 'report_problem'
    })
  }
  isConverting.value = false
}
</script>

<style scoped>
.q-pa-md {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 24px;
}
</style>
