
<script setup>
import { ref } from 'vue'

const newStudent = ref('')

const students = ref([
  { id: 1, name: 'Dara', gender: 'Male' },
  { id: 2, name: 'Sokha', gender: 'Female' },
  { id: 3, name: 'Vanna', gender: 'female' }
])

// TODO 1: Create addStudent function


// TODO 2: Create deleteStudent function


</script>

<template>
  <div class="min-h-screen bg-slate-100 p-6">

    <div class="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">

      <h1 class="text-3xl font-bold text-indigo-600 mb-6">
        Student Management
      </h1>

      <!-- TODO 3: Bind input with v-model -->
      <div class="flex gap-3 mb-6">
        <input
          class="flex-1 border rounded-lg p-3"
          placeholder="Enter student name"
        />

        <!-- TODO 4: Add v-bind:disabled and @click -->
        <button class="bg-indigo-600 text-white px-5 rounded-lg">
          Add Student
        </button>
      </div>

      <!-- TODO 5: Display total students -->


      <!-- TODO 6: Use v-if for empty list -->

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">

          <thead class="bg-slate-100">
            <tr>
              <th class="p-3">ID</th>
              <th class="p-3">Name</th>
              <th class="p-3">Gender</th>
              <th class="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            <!-- TODO 7: Use v-for and :key -->
            <tr class="border-b">
              <td class="p-3">Student ID</td>
              <td class="p-3">Student Name</td>
              <td class="p-3">Gender</td>
              <td class="p-3">
                <!-- TODO 8: Add delete button -->
                <button class="bg-red-500 text-white px-3 py-2 rounded-lg">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>

        </table>
      </div>

    </div>
  </div>
</template>
