<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products'
import ProductGrid from '../components/ProductGrid.vue'

const route = useRoute()
const router = useRouter()
const keyword = ref(route.query.q ?? '')
const items = computed(() => products.filter(p =>
  p.name.toLowerCase().includes(String(route.query.q ?? '').toLowerCase())))
const search = () => router.push({ path: '/search', query: { q: keyword.value } })
</script>

<template>
  <form @submit.prevent="search">
    <input v-model="keyword" placeholder="Search..." class="border p-2">
    <button class="p-2">Search</button>
  </form>
  <ProductGrid :items="items" />
</template>