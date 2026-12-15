<template>
 <div class="max-w-lg mx-auto mt-10">
  <h1 class="text-2xl mb-4">Dynamic List 
with Transitions</h1>
  <button @click="addItem" class="bg-blue
500 text-white py-2 px-4 rounded mb-4">
   Add Item
  </button>
  <button @click="removeItem" class="bg
red-500 text-white py-2 px-4 rounded mb-4">
   Remove Item
  </button>
  <TransitionGroup name="fade" tag="ul" 
class="space-y-2">
   <li v-for="item in items" 
:key="item.id" class="bg-gray-200 p-4 rounded 
shadow-lg">
    {{ item.text }}
   </li>
  </TransitionGroup>
 </div>
</template>

<script setup>
import { ref } from 'vue';

const show = ref(true);
</script>

<style scoped>
.custom-transition-enter-active,
.custom-transition-leave-active{
    transition: all 0.5s ease;
}

.custom-transitoin-enter-from,
.custom-transition-leave-to{
    opacity: 0;
    transition: translateY(30px);
}

</style>