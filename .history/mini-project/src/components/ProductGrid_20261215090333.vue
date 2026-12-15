<script setup>
import { RouterLink } from 'vue-router'
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <p v-if="!items.length">No products found.</p>
  <div v-else class="grid gap-4 grid-cols-2 md:grid-cols-4">
    <RouterLink v-for="item in items" :key="item.id"
      :to="{ name: 'product-detail', params: { id: item.id } }"
      class="bg-white rounded-xl p-4 border hover:border-blue-600">
      <div class="text-6xl text-center py-4">{{ item.icon }}</div>
      <h2 class="font-semibold">{{ item.name }}</h2>
      <p class="text-blue-700 font-bold">${{ item.price }}</p>
    </RouterLink>
  </div>
</template>