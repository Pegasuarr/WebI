<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products, categories } from '../data/products'
import ProductGrid from '../components/ProductGrid.vue'

const route = useRoute()
const router = useRouter()
const type = computed(() => route.query.type)
const items = computed(() =>
  type.value ? products.filter(p => p.category === type.value) : products)
const select = (c) => router.push({ path: '/category', query: c ? { type: c } : {} })
</script>

<template>
  <h1>ប្រភេទផលិតផល</h1>
  <div class="flex flex-wrap gap-2 mb-6">
    <button v-for="c in ['', ...categories]" :key="c" class="btn"
      :class="{ 'ring-4 ring-amber-400': (type || '') === c }"
      @click="select(c)">{{ c || 'All' }}</button>
  </div>
  <ProductGrid :items="items" />
</template>