<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-100">
    <div class="w-80 bg-white border rounded-xl p-6 text-center shadow">
      <h2 class="text-xl font-bold mb-4">Simple Calculator</h2>

      <div class="flex justify-center gap-2 mb-4">
        <input
          v-model.number="num1"
          type="number"
          class="w-20 border rounded-md text-center py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          v-model="operator"
          class="border rounded-md px-2 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
        </select>

        <input
          v-model.number="num2"
          type="number"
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

      <p class="text-lg font-semibold">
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

function calculate() {
  const a = Number(num1.value)
  const b = Number(num2.value)

  switch (operator.value) {
    case '+':
      result.value = a + b
      break
    case '-':
      result.value = a - b
      break
    case '*':
      result.value = a * b
      break
    case '/':
      result.value = b === 0 ? 'Error: Division by zero' : a / b
      break
    default:
      result.value = 0
  } 
}

function reset() {
  num1.value = 0
  num2.value = 0
  operator.value = '+'
  result.value = 0
}
</script>

<style>
</style>
