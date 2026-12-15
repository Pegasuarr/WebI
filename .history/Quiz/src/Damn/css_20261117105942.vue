<template>
    <div>
        <button @click="show = !show">Toggle</button>
        <transition name="custom-transition">
            <p v-if="show"></p>
        </transition>
    </div>
</template>