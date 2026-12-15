<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products'
import AppIcon from '../components/AppIcon.vue'

const route = useRoute()
const router = useRouter()
const product = computed(() => products.find(p => p.id === Number(route.params.id)))
</script>

<template>
  <div v-if="product" class="bg-white rounded-2xl p-6 border border-slate-200 max-w-2xl">
    <img
      :src="product.image"
      :alt="product.name"
      referrerpolicy="no-referrer"
      class="w-full max-h-72 object-contain rounded-xl bg-slate-50 p-4 mb-6"
    />
    <div class="inline-flex items-center gap-1.5 text-sm text-slate-600 mb-2">
      <AppIcon :name="product.icon" :size="16" />
      <span>{{ product.category }}</span>
    </div>
    <h1 class="text-3xl font-bold mb-2">{{ product.name }}</h1>
    <p class="text-slate-700 mb-4">{{ product.description }}</p>
    <p class="text-2xl text-blue-700 font-bold mb-6">${{ product.price }}</p>
    <button class="btn inline-flex items-center gap-2" @click="router.push('/products')">
      <AppIcon name="arrow-left" :size="16" />
      <span>Back to products</span>
    </button>
  </div>
  <div v-else>
    <p class="mb-4">Product not found</p>
    <button class="btn inline-flex items-center gap-2" @click="router.push('/products')">
      <AppIcon name="arrow-left" :size="16" />
      <span>Back to products</span>
    </button>
  </div>
</template>
