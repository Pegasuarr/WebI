<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <h1>404 រកមិនឃើញទំព័រ</h1>
  <button class="btn" @click="router.push('/')">ត្រឡប់ទៅ Home</button>
</template>