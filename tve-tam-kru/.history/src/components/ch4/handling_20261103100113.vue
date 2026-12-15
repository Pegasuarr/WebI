<template>
    <div>
        <button @click="handleClick">Click Me</button>
        <p>{{ message }}</p>
    </div>
</template>

<script>
    import{ref} from 'vue';
    const message = ref ('Hello,Vue 3!');

    function handleClick(){
        message.value = 'Button Clicked';
    }
</script>