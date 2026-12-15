<script setup>
import AppIcon from '../components/AppIcon.vue'
</script>

<template>
  <h1>ទំនាក់ទំនង</h1>
  <div class="space-y-2">
    <p class="flex items-center gap-2"><AppIcon name="phone" :size="18" /> ទូរស័ព្ទ៖ 012 345 678</p>
    <p class="flex items-center gap-2"><AppIcon name="mail" :size="18" /> អ៊ីមែល៖ info@techshop.example</p>
    <p class="flex items-center gap-2"><AppIcon name="map-pin" :size="18" /> អាសយដ្ឋាន៖ រាជធានីភ្នំពេញ</p>
  </div>
</template>
