<script setup>
import { RouterLink, RouterView } from 'vue-router'
const menu = [['/', 'Home'], ['/about', 'About'], ['/products', 'Products'],
  ['/category', 'Category'], ['/search', 'Search'], ['/featured', 'Featured'],
  ['/new-arrivals', 'New Arrivals'], ['/contact', 'Contact'], ['/profile', 'Profile']]
</script>

<template>
  <nav class="flex flex-wrap gap-4 p-4 bg-slate-900 text-white">
    <RouterLink v-for="[to, label] in menu" :key="to" :to="to"
      active-class="text-amber-300">{{ label }}</RouterLink>
  </nav>
  <main class="max-w-5xl mx-auto p-4"><RouterView /></main>
</template>