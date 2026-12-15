<template>
    <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">

        <!-- Product Card -->
        <div class="bg-white rounded-2xl shadow-xl p-6 w-80 transition transform hover:scale-105">
            <img src="images.jpg" alt="product" class="w-full h-64 object-cover rounded-lg mb-4" />

            <h2 class="text-xl font-bold mb-2">product name </h2>
            <p class="text-gray-600 mb-2">$product price </p>

            <!-- Dynamic Stock Status -->
            <p class="font-semibold mb-4">
                'In Stock' : 'Out of Stock'
            </p>

            <!-- Quantity Selector -->
            <input type="number" min="1"
                class="border border-gray-300 rounded-lg px-3 py-1 w-full mb-4 focus:ring-2 focus:ring-blue-400 outline-none" />

            <!-- Add to Cart Button -->
            <button>
                Add to Cart
            </button>
        </div>

        <!-- Cart Summary -->
        <div class="mt-6 w-80 bg-white rounded-xl shadow p-4">
            <h3 class="text-lg font-bold mb-2">Cart Summary</h3>
            <p>Total Items: <span class="text-blue-500 font-semibold"> cart.length </span></p>
            <p>Total Price: <span class="text-green-500 font-semibold">$ totalPrice</span></p>
        </div>
    </div>
</template>

<script setup>

// Product data
const product = ref({
    id: 1,
    name: 'Wireless Headphones',
    price: 49,
    stock: 5,
    image: headphones
})


</script>
