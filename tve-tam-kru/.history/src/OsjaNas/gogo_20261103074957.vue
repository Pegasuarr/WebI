<template>
    <div class="space-y-3">
        <input type="text" placeholder="Enter your name" class="border px-2 py-1 rounded":disabled="isDisabled">
        <button @click="isDisabled = !"></button>
    </div>
</template>