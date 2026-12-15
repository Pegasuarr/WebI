<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from './AppIcon.vue'

defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <p v-if="!items.length" class="text-slate-600">No products found.</p>
  <div v-else class="grid gap-4 grid-cols-2 md:grid-cols-4">
    <RouterLink
      v-for="item in items"
      :key="item.id"
      :to="{ name: 'product-detail', params: { id: item.id } }"
      class="bg-white rounded-xl p-4 border border-slate-200 hover:border-blue-600 transition-colors flex flex-col"
    >
      <img
        :src="item.image"
        :alt="item.name"
        referrerpolicy="no-referrer"
        class="w-full h-36 object-contain rounded-lg bg-slate-50 mb-3 p-2"
      />
      <div class="inline-flex items-center gap-1 text-xs text-slate-500 mb-1">
        <AppIcon :name="item.icon" :size="14" />
        <span>{{ item.category }}</span>
      </div>
      <h2 class="font-semibold text-slate-900">{{ item.name }}</h2>
      <p class="text-blue-700 font-bold mt-auto pt-1">${{ item.price }}</p>
    </RouterLink>
  </div>
</template>
