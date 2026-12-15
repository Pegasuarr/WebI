<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-100">
    <div class="w-80 bg-white border rounded-xl p-6 text-center shadow">
      <h2 class="text-xl font-bold mb-4">Simple Calculator</h2>

      <div class="flex justify-center gap-2 mb-4">
        <input
          v-model.number="num1"
          type="number"
          @keyup.enter="calculate"
          class="w-20 border rounded-md text-center py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          v-model="operator"
          class="border rounded-md px-2 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="+">+</option>
          <option value="-">−</option>
          <option value="*">×</option>
          <option value="/">÷</option>
        </select>

        <input
          v-model.number="num2"
          type="number"
          @keyup.enter="calculate"
          class="w-20 border rounded-md text-center py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div class="flex justify-center gap-2 mb-4">
        <button
          @click="calculate"
          class="bg-blue-500 text-white px-5 py-2 rounded-full hover:bg-blue-600"
        >
          Calculate
        </button>

        <button
          @click="reset"
          class="bg-gray-300 text-gray-700 px-5 py-2 rounded-full hover:bg-gray-400"
        >
          Reset
        </button>
      </div>

      <p v-if="error" class="text-red-500 font-semibold">{{ error }}</p>
      <p v-else class="text-lg font-semibold">
        Result: <span class="font-bold text-black">{{ result }}</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const num1 = ref(0)
const num2 = ref(0)
const operator = ref('+')
const result = ref(0)
const error = ref('')

function calculate() {
  error.value = ''

  if (num1.value === '' || num2.value === '') {
    error.value = 'Please enter both numbers'
    return
  }

  const a = Number(num1.value)
  const b = Number(num2.value)
  let value

  switch (operator.value) {
    case '+':
      value = a + b
      break
    case '-':
      value = a - b
      break
    case '*':
      value = a * b
      break
    case '/':
      if (b === 0) {
        error.value = 'Cannot divide by zero'
        return
      }
      value = a / b
      break
    default:
      value = 0
  }

  // Trim floating point noise (0.1 + 0.2 -> 0.3)
  result.value = parseFloat(value.toFixed(10))
}

function reset() {
  num1.value = 0
  num2.value = 0
  operator.value = '+'
  result.value = 0
  error.value = ''
}
</script>