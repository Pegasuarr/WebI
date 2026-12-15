<script setup>
import { products } from '../data/products'
import ProductGrid from '../components/ProductGrid.vue'
</script>

<template>
  <h1>ផលិតផលទាំងអស់</h1>
  <ProductGrid :items="products" />
</template>