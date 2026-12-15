<template>
  <div class="min-h-screen bg-gray-100 p-10">

    <h1 class="text-4xl font-bold text-center text-blue-900 mb-10">
      Student Entry Form
    </h1>

    <!-- Form Container -->
    <div class="bg-white p-8 rounded-xl shadow max-w-4xl mx-auto">

      <!-- Student Name -->
      <h2 class="text-xl font-semibold text-blue-900 mb-3">Student Name</h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <input placeholder="First" class="w-full border-2 border-yellow-400 p-3 rounded-md" />
        <input placeholder="Last" class="w-full border-2 border-yellow-400 p-3 rounded-md" />
      </div>

      <!-- Grade + Age -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label class="font-semibold text-blue-900">Grade</label>
          <input type="number" class="w-full border-2 border-yellow-400 p-3 rounded-md mt-1" />
        </div>

        <div>
          <label class="font-semibold text-blue-900">Age</label>
          <input type="number" class="w-full border-2 border-yellow-400 p-3 rounded-md mt-1" />
        </div>
      </div>

      <!-- Address -->
      <h2 class="text-xl font-semibold text-blue-900 mb-3">Address</h2>

      <input placeholder="Street Address" class="w-full border-2 border-yellow-400 p-3 rounded-md mb-4" />

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
        <input placeholder="City" class="w-full border-2 border-yellow-400 p-3 rounded-md" />
        <input placeholder="Region" class="w-full border-2 border-yellow-400 p-3 rounded-md" />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
        <select class="w-full border-2 border-yellow-400 p-3 rounded-md">
          <option>Cambodia</option>
          <option>Vietnam</option>
          <option>Laos</option>
        </select>
      </div>

      <!-- Error Message -->
      <p class="text-red-600 text-center mb-4">
        {{ errorMessage }}  
      </p>

      <!-- Buttons -->
      <div class="text-center mt-4">
        <button @click="addStudent" class="bg-blue-600 px-2 py-3 rounded-md text-white text-xl mr-4">
          Add Student
        </button>

        <button @click="updateStudent" class="bg-green-600 px-2 py-3 rounded-md text-white text-xl">
          Update Student
        </button>

        <button @click="cancelEdit" class="bg-gray-600 px-2 py-3 rounded-md text-white text-xl ml-4">
          Cancel
        </button>
      </div>

    </div>

    <!-- Student List -->
    <h2 class="text-3xl font-bold text-center mt-12 mb-6">Student List</h2>

    <transition-group name="fade" tag="ul" class="max-w-4xl mx-auto space-y-4">
      <li v-for="(s, index) in students" :key="s.id" class="bg-white p-6 rounded shadow flex justify-between">
        <div>
          <p><b>Name:</b> firstName lastName </p>
          <p><b>Grade:</b> grade <b>Age:</b> age </p>
          <p><b>Address:</b> street , city , region , country </p>

        </div>

        <div class="flex space-x-3">
          <button class="text-yellow-500 font-bold">Edit</button>
          <button class="text-red-500 font-bold">Delete</button>
        </div>
      </li>
    </transition-group>

  </div>
</template>

<script setup>

</script>

<style>
.btn-green {
  background-color: #16a34a;
  color: white;
  padding: 12px 30px;
  border-radius: 8px;
  font-size: 18px;
}

.btn-gray {
  background-color: #6b7280;
  color: white;
  padding: 12px 30px;
  border-radius: 8px;
  font-size: 18px;
}

/* Animation */
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.fade-enter-active,
.fade-leave-active {
  transition: 0.3s ease;
}
</style>
