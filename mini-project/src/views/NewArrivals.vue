<script setup>
import { products } from '../data/products'
import ProductGrid from '../components/ProductGrid.vue'
</script>

<template>
  <h1>ផលិតផលថ្មីៗ</h1>
  <ProductGrid :items="products.filter(p => p.isNew)" />
</template>