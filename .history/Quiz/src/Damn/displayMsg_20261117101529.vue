<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
    <!-- Buttons to trigger notifications -->
    <div class="space-x-4 mb-6">
      <button @click="showMessage('success')"
        class="px-4 py-2 bg-rose-300 text-white rounded-lg shadow-md hover:bg-rose-500 transition-all duration-300">
        Show Success
      </button>
      <button @click="showMessage('error')"
        class="px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition-all duration-300">
        Show Error
      </button>
      <button @click="showMessage('info')"
        class="px-4 py-2 bg-blue-400 text-white rounded-lg shadow-md hover:bg-blue-600 transition-all duration-300">
        Show Info
      </button>
    </div>

    <!-- Notification with a real fade transition -->
    <Transition
      enter-active-class="transition-opacity duration-500"
      leave-active-class="transition-opacity duration-500"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div v-if="isVisible"
        :class="colors[type]"
        class="fixed top-40 left-1/2 -translate-x-1/2 w-96 p-4 rounded-lg shadow-lg text-center">
        <p class="text-lg font-semibold">{{ textMsg }}</p>
        <button @click="closeMessage"
          class="mt-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-all duration-200">
          Dismiss
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isVisible = ref(false)
const textMsg = ref('')
const type = ref('info')00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000

const messages = {
  success: 'Action completed successfully!',
  error: 'Something went wrong!',
  info: 'Here is the important information!',
}

const colors = {
  success: 'bg-rose-300 text-rose-800',
  error: 'bg-red-500 text-white',
  info: 'bg-blue-400 text-white',
}

const showMessage = (msgType) => {
  type.value = msgType
  textMsg.value = messages[msgType]
  isVisible.value = true
}

const closeMessage = () => {
  isVisible.value = false
}
</script>