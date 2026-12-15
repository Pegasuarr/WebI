<script setup>
import { useRouter } from 'vue-router'
import { products } from '../data/products'
import ProductGrid from '../components/ProductGrid.vue'
const router = useRouter()
</script>

<template>
  <h1>សូមស្វាគមន៍មកកាន់ TechShop</h1>
  <p class="mb-4">ហាងលក់ទូរស័ព្ទ កុំព្យូទ័រ និងគ្រឿងបន្លាស់។</p>
  <button class="btn mb-8" @click="router.push('/products')">មើលផលិតផលទាំងអស់</button>
  <ProductGrid :items="products.filter(p => p.featured)" />
</template>