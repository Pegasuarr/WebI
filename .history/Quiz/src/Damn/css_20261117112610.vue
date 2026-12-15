<template>
  <div class="p-6">
    <button @click="show = !show" class="mb-6 px-4 py-2 bg-blue-500 text-white rounded">
      Toggle
    </button>

    <div class="flex gap-6">
      <transition name="down">
        <div v-if="show" class="box">translateY(30px)<br />slides from below</div>
      </transition>

      <transition name="up">
        <div v-if="show" class="box">translateY(-30px)<br />slides from above</div>
      </transition>

      <transition name="right">
        <div v-if="show" class="box">translateX(30px)<br />slides from the right</div>
      </transition>

      <transition name="left">
        <div v-if="show" class="box">translateX(-30px)<br />slides from the left</div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const show = ref(true)
</script>

<style scoped>
.box {
  width: 140px;
  padding: 16px;
  background: #e0f2fe;
  border-radius: 8px;
  text-align: center;
  font-size: 14px;
}

/* shared animation timing */
.down-enter-active, .down-leave-active,
.up-enter-active, .up-leave-active,
.right-enter-active, .right-leave-active,
.left-enter-active, .left-leave-active {
  transition: all 0.5s ease;
}

/* each one only differs in the transform */
.down-enter-from, .down-leave-to   { opacity: 0; transform: translateY(30px); }
.up-enter-from, .up-leave-to       { opacity: 0; transform: translateY(-30px); }
.right-enter-from, .right-leave-to { opacity: 0; transform: translateX(30px); }
.left-enter-from, .left-leave-to   { opacity: 0; transform: translateX(-30px); }
</style>