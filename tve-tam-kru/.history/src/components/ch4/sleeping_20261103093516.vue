<script setup>
    import { ref ,computed} from 'vue'
    const originalPrice = ref(4)
    const discount = ref(6)
    const totalPrice = computed(()=>{
        return originalPrice.value - (originalPrice.value * discount.value / 100)
    })
</script>

<template>
    <div class="w-1/2 h-auto mt-auto border-2 border-blue-800 rounded-2">
    
     <h1 class="text-5x1 text-center p-5 font-bold">Total Price Calculator</h1>
        <div class="w-full p-5 block">
            <label class="text-2x1"> Original price</label>
            <input type="number" class="text-2x1 border-2 border-2 border-red-400 w-full">
        </div>
    
        <div class="w-full p-5 block">
            <label class="text-2x1"> Discount Percentage</label>
            <input type="number" class="text-2x1 border-2 border-2 border-red-400 w-full">
        </div>
        <p class="text-3xl text-center font-bold">Total Price After Discount:
            <span v-bind:class="[totalPrice == 0? 'text-black-600 font-bold': 'text-blue-600 fond-bold']"">{{ totalPrice() }}</span>
         </p>
<script setup>
import { ref, computed } from 'vue'

const originalPrice = ref(4)
const discount = ref(6)

const totalPrice = computed(() => {
  return originalPrice.value - (originalPrice.value * discount.value / 100)
})
</script>

<template>
  <div class="w-1/2 h-auto mt-auto border-2 border-blue-800 rounded-2xl">
    <h1 class="text-5xl text-center p-5 font-bold">Total Price Calculator</h1>

    <div class="w-full p-5 block">
      <label class="text-2xl">Original price</label>
      <input v-model.number="originalPrice" type="number" class="text-2xl border-2 border-red-400 w-full">
    </div>

    <div class="w-full p-5 block">
      <label class="text-2xl">Discount Percentage</label>
      <input v-model.number="discount" type="number" class="text-2xl border-2 border-red-400 w-full">
    </div>

    <p class="text-3xl text-center font-bold">
      Total Price After Discount:
      <span :class="totalPrice === 0 ? 'text-gray-600 font-bold' : 'text-blue-600 font-bold'">
        {{ totalPrice }}
      </span>
    </p>
  </div>
</template>
    </div>

</template>