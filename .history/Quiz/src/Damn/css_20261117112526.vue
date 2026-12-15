<template>
    <div>
        <button @click="show = !show">Toggle</button>
        <transition name="custom-transition">
            <p v-if="show">This element will transition</p>
        </transition>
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
    transition: translateY(100px);
}

</style>