<template>
    <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">

        <!-- Product Card -->
        <div class="bg-white rounded-2xl shadow-xl p-6 w-80 transition transform hover:scale-105">
            <img src="https://www.google.com/imgres?q=headphone&imgurl=https%3A%2F%2Fi5.walmartimages.com%2Fseo%2FWireless-Bluetooth-Headphones-5-4-40H-Playtime-3-EQ-Modes-4-Micrs-ENC-Noise-Cancelling-Clear-Calls-Bass-Boosted-85-Comfort-Fit-Ear-Headphones-Travel_c3c4f269-2f1d-4a2b-8fca-5d58f591c418.4b3f7988441c194b6a04585a172796ce.jpeg&imgrefurl=https%3A%2F%2Fwww.ubuy.com.kh%2Fen%2Fproduct%2FPHP0C1N5G-wireless-bluetooth-headphones-5-4-40h-playtime-with-3-eq-modes-4-micrs-enc-noise-cancelling-for-clear-calls-bass-boosted-by-85-comfort-fit-over%3Fsrsltid%3DAYCX9vK-wG9LsP-rIhm7SEL3edYi6wex2BohKa28yWZPHm77coGjSaF-&docid=Q52izchXoWSJYM&tbnid=i3YAzKaIQB1sLM&vet=12ahUKEwjoh6STke2XAxV2j-EIHajXGaMQnPAOegQIOBAA..i&w=1600&h=1600&hcb=2&ved=2ahUKEwjoh6STke2XAxV2j-EIHajXGaMQnPAOegQIOBAA" alt="product" class="w-full h-64 object-cover rounded-lg mb-4" />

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
