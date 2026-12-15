<script setup>
import AppIcon from '../components/AppIcon.vue'
</script>

<template>
  <h1>ព័ត៌មានអ្នកប្រើប្រាស់</h1>
  <div class="space-y-2">
    <p class="flex items-center gap-2"><AppIcon name="user" :size="18" /> ឈ្មោះ៖ សុខ ដារា</p>
    <p class="flex items-center gap-2"><AppIcon name="mail" :size="18" /> អ៊ីមែល៖ dara@example.com</p>
    <p class="flex items-center gap-2"><AppIcon name="star" :size="18" /> តួនាទី៖ អតិថិជន</p>
  </div>
</template>
