<script setup>
import { RouterLink, RouterView } from 'vue-router'
import AppIcon from './components/AppIcon.vue'

const menu = [
  ['/', 'Home', 'home'],
  ['/about', 'About', 'info'],
  ['/products', 'Products', 'package'],
  ['/category', 'Category', 'grid'],
  ['/search', 'Search', 'search'],
  ['/featured', 'Featured', 'star'],
  ['/new-arrivals', 'New Arrivals', 'sparkles'],
  ['/contact', 'Contact', 'mail'],
  ['/profile', 'Profile', 'user']
]
</script>

<template>
  <nav class="flex flex-wrap gap-4 p-4 bg-slate-900 text-white">
    <RouterLink
      v-for="[to, label, icon] in menu"
      :key="to"
      :to="to"
      :active-class="to === '/' ? '' : 'text-amber-300'"
      exact-active-class="text-amber-300"
      class="inline-flex items-center gap-1.5 hover:text-amber-200 transition-colors"
    >
      <AppIcon :name="icon" :size="16" />
      <span>{{ label }}</span>
    </RouterLink>
  </nav>
  <main class="max-w-5xl mx-auto p-4"><RouterView /></main>
</template>
