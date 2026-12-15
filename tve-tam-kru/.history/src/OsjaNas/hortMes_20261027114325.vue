<script setup>
import{reactive,computed,ref} from 'vue';
const info = reactive({
    storeName: "Sbay",
    products: "Laptop, Phone, Tablet",
    price: 1000,
    quantity: 10,
})
function totalValue(price,quantity){
    return price * quantity
}

const t_v = totalValue(price.value,quantity.vlaue)

</script>

<template>
<div class="w-1/2 h-80 border-3 border-pink-400 rounded -2x1 p-5 mt-5 ml-5">

        <p>Store Name: {{ info.storeName }}</p>
        <p>Products: {{ info.products }}</p>
        <p>Price: {{ info.price }}</p>
        <span>Quantity: {{ info.Quantity }}</span>
        <p>Result: {{ totalValue }}</p>

</div>

</template>