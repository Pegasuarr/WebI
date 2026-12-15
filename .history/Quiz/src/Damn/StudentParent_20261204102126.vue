<template>
    <div class="min-h-screen bg-white p-3">

        <h1 class="text-2xl font-bold mb-5">
            Student Gallery
        </h1>

        <!-- TODO 1: Create responsive grid -->
        <div class="grid grid-cols-1 gap-1.5 lg:grid-cols-4">

            <!-- TODO 2: Loop through students -->
            <StudentCardChild 
           
            :key="student.id"
            :student="Student"/> <!-- TODO 3: Pass student data using props -->

        </div>

    </div>
</template>

<script setup>
// TODO 4: Import StudentCard component
import StudentCardChild from './StudentCardChild.vue';

// TODO 5: Create student array
const students = [
    {
        id: 1,
        name: 'Alice',
        age: 21,
        major: 'Computer Science',
        badge: 'Top Student',
        image: 'https://i.pravatar.cc/150?img=47'
    },
    {
        id: 2,
        name: 'Bob',
        age: 22,
        major: 'Mathematics',
        badge: '',
        image: 'https://i.pravatar.cc/150?img=12'
    },
    {
        id: 3,
        name: 'Charlie',
        age: 20,
        major: 'Physics',
        badge: 'Star',
        image: 'https://i.pravatar.cc/150?img=13'
    },
    {
        id: 4,
        name: 'Daniel',
        age: 23,
        major: 'Chemistry',
        badge: '',
        image: 'https://i.pravatar.cc/150?img=11'
    }
]
</script>
