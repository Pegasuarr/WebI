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

    <!-- Notification with Tailwind transitions -->
    <div v-if = "isVisible" :class="{
      'bg-rose-300 text-rose-800': textMsg === 'Action completed successfully!',
      'bg-red-500 text-white': textMsg === 'Something went wrong!',
      'bg-blue-400 text-white': textMsg === 'Here is the important information!'
        }"
      class="fixed top-40 left-1/2 transform -translate-x-1/2 w-96 p-4 rounded-lg shadow-lg text-center transition-opacity duration-500">
      <p class="text-lg font-semibold">{{ textMsg }}</p>
      <button @click="closeMessagge" 
      class="mt-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-all duration-200">
        Dismiss
      </button>
    </div>
  </div>
</template>

<script setup>
    import {ref} from 'vue'

    const isVisible = ref(false)
    const textMsg = ref()


    const showMessage = (msgType)=> {   
        isVisible.value = true
        if(msgType === 'success'){
            textMsg.value = 'Action completed successfully!'
        }else if(msgType === 'error'){
            textMsg.value = 'Somthing went wrong!'
        }else if(msgType === 'info'){
            textMsg.value = 'Here is the important information!'
        }
    }

    const closeMessagge = ()=>{
        isVisible.value = false
    }

</script>