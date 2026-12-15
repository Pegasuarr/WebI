<script setup>
import { products } from '../data/products'
import ProductGrid from '../components/ProductGrid.vue'
</script>

<template>
  <h1>ផលិតផលពេញនិយម</h1>
  <ProductGrid :items="products.filter(p => p.featured)" />
</template>