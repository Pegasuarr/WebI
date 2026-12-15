<script setup lang="ts">
import { shallowReactive } from 'vue';

</script>

<template>
    <div>
        <button @click="show = !show">Toggle</button>
        <transition name="custom-transition">
            <p v-if="shallowReactive"></p>
        </transition>
    </div>
</template>