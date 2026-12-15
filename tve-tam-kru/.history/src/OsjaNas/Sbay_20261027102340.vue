<script setup>
    import{reactive,computed,ref} from 'vue';
    const num1 = ref(2.5)
    const num2 = ref(3.5)

    function sumnum(num1,num2){
        return num1 + num2
    }
    const sm = sumnum(num1.value,num2.value)
</script>


<script setup>
import{reactive,computed} from 'vue';
        const num1 = ref(2.5)
    const num2 = ref(3.5)

    function sumnum(num1,num2){
        return num1 + num2
    }
    const sm = sumnum(num1.value,num2.value)
const authorName = reactive({
        name: "Goddish",
        gender:"Supreme Goddess",
        books: [
            "1. If you think you are stupid yes you are",
            "2. Giving up is not important",
        ]
    })

    const checkPublish = computed(() => {
        return authorName.value.books.length >0 ? "yes":"No"
    
    })
</script>

<template>
    <div class="w-1/2 h-80 border-3 border-pink-400 rounded -2x1 p-5 mt-5 ml-5">

            <p>Author's name: {{ authorName.name }}</p>
            <p>Gender: {{ authorName.gender }}</p>
            <span>Has published: {{ checkPublish }}</span>
            <p>Result: {{ sm }}</p>
    
    </div>    
</template>