<template>
  <p>Original Price: {{ price }}</p>
  <p>Price with Tax: {{ priceWithTax }}</p>
</template>

<script>
import { ref,computed } from 'vue';


const price = ref(100);
const taxRate = ref(0.2);

const priceWithTax = computed(() => price.value + price.value * taxRate.value);
</script>