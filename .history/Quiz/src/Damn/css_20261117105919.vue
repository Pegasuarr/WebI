<template>
    <div>
        <button @click="show = !show">Toggle</button>
        <transition name="custom-transition">
            <p></p>
        </transition>
    </div>
</template>