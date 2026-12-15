<template>
    <div 
        class="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl shadow-lg p-6 flex flex-col items-center text-center">

        <!-- TODO 1: Display student image -->
        <img :src="student.image" class="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md mb-4" />

        <!-- TODO 2: Display student name -->
        <h2 class="text-lg font-bold text-gray-800">
            {{ student.name }}
        </h2>

        <!-- TODO 3: Display student age -->
        <p class="text-gray-600 text-sm mt-1">
            Age: {{ student.age }}
        </p>

        <!-- TODO 4: Display student major -->
        <p class="text-gray-600 text-sm mt-1">
            Major: {{ student.major }}
        </p>

        <!-- TODO 5: Show badge only if badge exists -->
        <span v-if="student.badge" class="mt-3 px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">
            {{ student.badge }}
        </span>

        <button class="mt-4 bg-blue-500 text-white px-4 py-2 rounded-full">
            View Details
        </button>

        <button class="mt-2 bg-gray-200 text-gray-800 px-4 py-2 rounded-full">
            Contact
        </button>

        <button>
            
        </button>

    </div>
</template>

<script setup>
// TODO 6: Receive props from parent
const props = defineProps({
    student: {
        type: Object,
        required: true
    }
});
</script>