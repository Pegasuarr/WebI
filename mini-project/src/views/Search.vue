<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products'
import ProductGrid from '../components/ProductGrid.vue'
import AppIcon from '../components/AppIcon.vue'

const route = useRoute()
const router = useRouter()
const keyword = ref(String(route.query.q ?? ''))

watch(
  () => route.query.q,
  (q) => {
    keyword.value = String(q ?? '')
  }
)

const items = computed(() =>
  products.filter(p =>
    p.name.toLowerCase().includes(String(route.query.q ?? '').toLowerCase())
  )
)

const search = () => router.push({ path: '/search', query: keyword.value ? { q: keyword.value } : {} })
</script>

<template>
  <h1>ស្វែងរកផលិតផល</h1>
  <form @submit.prevent="search" class="flex gap-2 mb-6">
    <input
      v-model="keyword"
      placeholder="Search..."
      class="border border-slate-300 bg-white rounded-lg px-3 py-2 flex-1 max-w-sm"
    />
    <button class="btn inline-flex items-center gap-2">
      <AppIcon name="search" :size="16" />
      <span>Search</span>
    </button>
  </form>
  <ProductGrid :items="items" />
</template>
