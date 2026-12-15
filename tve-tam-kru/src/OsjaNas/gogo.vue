<template>
    <div class="space-y-3">
        <input type="text" placeholder="Enter your name" class="border px-2 py-1 rounded":disabled="isDisabled">
        <button @click="isDisabled = !isDisabled" class="bg-blue-500 text-white px-4 py-2 roounded">
            {{ isDisabled ? 'Enable Input' : 'Disabled Input' }}
        </button>
    </div>
</template>

<script setup>
import { ref } from 'vue'
const isDisabled = ref(false)
</script>