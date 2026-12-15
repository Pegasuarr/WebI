<script setup>
import{reactive,computed} from 'vue';
    const authorName = reactive({
        name: "Goddish",
        gender:"Supreme Goddess",
        books: [
            "1. If you think you are stupid yes you are",
            "2. Giving up is not important",
        ]
    })

    const checkPublish = computed(() => {
        return authorName.books.length >0 ? "yes":"No"
    })
</script>

<template>
    <div class="w-1/2 h-80 border-3 border-pink-400 rounded -2x1 p-5 mt-5 ml-5">

            <p>Author's name: {{ authorName.name }}</p>
            <p>Gender: {{ authorName.gender }}</p>
            <p>Books:</p>
            <ul>
                <li v-for="(book, index) in authorName.books" :key="index">
                    {{ book }}
                </li>
            </ul>
            <span>Has published: {{ checkPublish }}</span>
    
    </div>    
</template>