<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products'

const route = useRoute()
const router = useRouter()
const product = computed(() => products.find(p => p.id === Number(route.params.id)))
</script>

<template>
  <div v-if="product">
    <h1 class="text-3xl font-bold">{{ product.name }}</h1>
    <p>{{ product.description }}</p>
    <p class="text-blue-700 font-bold">${{ product.price }}</p>
    <button @click="router.push('/products')">Back to products</button>
  </div>
  <p v-else>Product not found</p>
</template>