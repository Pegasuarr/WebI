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
        <input v-model.trim="sfirstname" placeholder="First" class="w-full border-2 border-yellow-400 p-3 rounded-md" />
        <input v-model.trim="slastname" placeholder="Last" class="w-full border-2 border-yellow-400 p-3 rounded-md" />
      </div>

      <!-- Grade + Age -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label class="font-semibold text-blue-900">Grade</label>
          <input v-model.number="sgrade" type="number" min="1" max="12" class="w-full border-2 border-yellow-400 p-3 rounded-md mt-1" />
        </div>

        <div>
          <label class="font-semibold text-blue-900">Age</label>
          <input v-model.number="sage" type="number" min="3" max="100" class="w-full border-2 border-yellow-400 p-3 rounded-md mt-1" />
        </div>
      </div>

      <!-- Address -->
      <h2 class="text-xl font-semibold text-blue-900 mb-3">Address</h2>

      <input v-model.trim="saddress" placeholder="Street Address" class="w-full border-2 border-yellow-400 p-3 rounded-md mb-4" />

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
        <input v-model.trim="scity" placeholder="City" class="w-full border-2 border-yellow-400 p-3 rounded-md" />
        <input v-model.trim="sregion" placeholder="Region" class="w-full border-2 border-yellow-400 p-3 rounded-md" />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
        <select v-model="scountry" class="w-full border-2 border-yellow-400 p-3 rounded-md">
          <option value="Cambodia">Cambodia</option>
          <option value="Vietnam">Vietnam</option>
          <option value="Laos">Laos</option>
          <option value="Singapore">Singapore</option>
          <option value="Brunei">Brunei</option>
          <option value="China">China</option>
            <option value="Thailand">Thailand</option>
        </select>
      </div>

      <!-- Error Message -->
      <p v-if="errorMsg" class="text-red-600 text-center mb-4">
        {{ errorMessage }}
      </p>

      <!-- Buttons -->
      <div class="text-center mt-4">
        <button
          v-if="!isEditing"
          @click="addStudent"
          class="bg-blue-600 px-2 py-3 rounded-md text-white text-xl mr-4"
        >
          Add Student
        </button>

        <template v-else>
          <button @click="updateStudent" class="bg-green-600 px-2 py-3 rounded-md text-white text-xl">
            Update Student
          </button>

          <button @click="cancelEdit" class="bg-gray-600 px-2 py-3 rounded-md text-white text-xl ml-4">
            Cancel
          </button>
        </template>
      </div>

    </div>

    <!-- Student List -->
    <h2 class="text-3xl font-bold text-center mt-12 mb-6">Student List</h2>

    <p v-if="students.length === 0" class="text-center text-gray-500">
      No students yet. Add one using the form above.
    </p>

    <transition-group name="fade" tag="ul" class="max-w-4xl mx-auto space-y-4">
      <li
        v-for="s in students"
        :key="s.id"
        class="bg-white p-6 rounded shadow flex justify-between"
        :class="{ 'ring-2 ring-yellow-400': s.id === editingId }"
      >
        <div>
          <p><b>Name:</b> {{ s.firstName }} {{ s.lastName }}</p>
          <p><b>Grade:</b> {{ s.grade }} <b class="ml-3">Age:</b> {{ s.age }}</p>
          <p><b>Address:</b> {{ s.street }}, {{ s.city }}, {{ s.region }}, {{ s.country }}</p>
        </div>

        <div class="flex space-x-3">
          <button @click="editStudent(s)" class="text-yellow-500 font-bold">Edit</button>
          <button @click="deleteStudent(s.id)" class="text-red-500 font-bold">Delete</button>
        </div>
      </li>
    </transition-group>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// Form fields
const sfirstname = ref('');
const slastname = ref('');
const sgrade = ref('');
const sage = ref('');
const scity = ref('');
const sregion = ref('');
const scountry = ref('Cambodia');
const saddress = ref('');

// App state
const students = ref([]);
const errorMessage = ref('');
const editingId = ref(null);
const nextId = ref(1);

const isEditing = computed(() => editingId.value !== null);

function validate() {
  if (!sfirstname.value || !slastname.value) {
    errorMessage.value = 'Please enter the first and last name.';
    return false;
  }
  if (!sgrade.value || sgrade.value < 1 || sgrade.value > 12) {
    errorMessage.value = 'Grade must be a number between 1 and 12.';
    return false;
  }
  if (!sage.value || sage.value < 3 || sage.value > 100) {
    errorMessage.value = 'Please enter a valid age.';
    return false;
  }
  if (!saddress.value || !scity.value || !sregion.value) {
    errorMessage.value = 'Please complete the street, city and region.';
    return false;
  }
  errorMessage.value = '';
  return true;
}

function clearForm() {
  sfirstname.value = '';
  slastname.value = '';
  sgrade.value = '';
  sage.value = '';
  saddress.value = '';
  scity.value = '';
  sregion.value = '';
  scountry.value = 'Cambodia';
}

function buildStudent(id) {
  return {
    id,
    firstName: sfirstname.value,
    lastName: slastname.value,
    grade: sgrade.value,
    age: sage.value,
    street: saddress.value,
    city: scity.value,
    region: sregion.value,
    country: scountry.value,
  };
}

function addStudent() {
  if (!validate()) return;
  students.value.push(buildStudent(nextId.value++));
  clearForm();
}

function editStudent(s) {
  editingId.value = s.id;
  sfirstname.value = s.firstName;
  slastname.value = s.lastName;
  sgrade.value = s.grade;
  sage.value = s.age;
  saddress.value = s.street;
  scity.value = s.city;
  sregion.value = s.region;
  scountry.value = s.country;
  errorMessage.value = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateStudent() {
  if (!validate()) return;
  const index = students.value.findIndex((s) => s.id === editingId.value);
  if (index !== -1) {
    students.value[index] = buildStudent(editingId.value);
  }
  cancelEdit();
}

function cancelEdit() {
  editingId.value = null;
  errorMessage.value = '';
  clearForm();
}

function deleteStudent(id) {
  students.value = students.value.filter((s) => s.id !== id);
  if (editingId.value === id) cancelEdit();
}
</script>

<style>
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