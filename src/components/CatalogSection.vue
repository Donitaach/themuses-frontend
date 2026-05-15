<script setup lang="ts">
import { useRouter } from 'vue-router'

import { useCartStore } from "@/stores/cartStore";

import type { Product } from "@/types/product";

const props = defineProps<{
  product: Product
}>();

const cartStore = useCartStore();

const router = useRouter();

/**
 * Fungsi Add to Cart menggunakan Store
 * Angka di Navbar akan otomatis terupdate karena reaktivitas Pinia
 */
const handleAddToCart = async (): Promise<void> => {

  const res = await cartStore.addToCart(
    props.product
  );

  if (!res.success) {

    alert(res.message);

    return;
  }

  /**
   * Reload cart agar item terbaru masuk
   */
  await cartStore.loadCart();
};

/**
 * Fungsi Direct Checkout
 * Flow:
 * 1. Tambahkan produk ke cart
 * 2. Reload cart terbaru
 * 3. Reset selected item
 * 4. Select item yang baru dicheckout
 * 5. Redirect ke halaman checkout
 */
const handleCheckout = async (): Promise<void> => {

  /**
   * Tambahkan ke cart
   */
  const res = await cartStore.addToCart(
    props.product
  );

  if (!res.success) {

    alert(res.message);

    return;
  }

  /**
   * Refresh cart terbaru
   */
  await cartStore.loadCart();

  /**
   * Reset semua selected
   */
  cartStore.items.forEach((item) => {

    item.selected = false;
  });

  /**
   * Cari item cart berdasarkan product id
   */
  const cartItem = cartStore.items.find(
    (item) =>
      item.product_id === props.product.id
  );

  /**
   * Select otomatis item checkout
   */
  if (cartItem) {

    cartItem.selected = true;
  }

  /**
   * Redirect ke checkout
   */
  router.push('/checkout');
};

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID').format(price);
};
</script>

<template>
  <div class="group bg-white border border-gray-100 rounded-sm overflow-hidden transition-all duration-500 hover:shadow-xl flex flex-col h-full">
    
    <!-- Product Image & Overlay -->
    <div class="relative aspect-square overflow-hidden bg-gray-50">

      <img 
        :src="product.image_url" 
        :alt="product.name"
        class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
      />
      
      <!-- Overlay View Details -->
      <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 z-10 pointer-events-none group-hover:pointer-events-auto">

        <router-link
          :to="`/product/${product.id}`"
          class="bg-white text-primary px-6 py-2 font-raleway text-[10px] font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-accent transition-colors cursor-pointer"
        >
          View Details
        </router-link>

      </div>

      <!-- Gemstone Badge -->
      <div class="absolute top-4 left-4">

        <span class="bg-white/90 px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-raleway font-bold text-primary shadow-sm border border-gray-50">

          {{ product.gemstone }}

        </span>

      </div>

    </div>

    <!-- Product Info -->
    <div class="p-10 flex flex-col flex-grow">

      <div class="mb-4">

        <h3 class="font-playfair text-xl text-primary font-medium uppercase tracking-wide leading-tight mb-2">

          {{ product.name }}

        </h3>

      </div>

      <div class="flex justify-between items-center mb-6">

        <p class="font-raleway font-extrabold text-primary text-base">

          IDR {{ formatPrice(product.price) }}

        </p>

        <div class="flex items-center gap-2">

          <div 
            :class="product.stock > 0 ? 'bg-success' : 'bg-danger'" 
            class="w-2 h-2 rounded-full"
          />

          <p 
            class="text-[10px] font-bold uppercase tracking-widest"
            :class="product.stock > 0 ? 'text-success' : 'text-danger'"
          >

            {{ product.stock > 0 ? 'In Stock' : 'Out of Stock' }}

          </p>

        </div>

      </div>

      <!-- Action Buttons -->
      <div class="flex gap-3 mt-auto">

        <!-- 🛒 ADD TO CART -->
        <button 
          @click.stop="handleAddToCart"
          type="button"
          class="px-4 border border-primary text-primary py-3 flex items-center justify-center hover:bg-gray-50 transition-all duration-300 cursor-pointer disabled:opacity-50"
          :disabled="product.stock <= 0"
        >

          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">

            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />

          </svg>

        </button>
        
        <!-- CHECKOUT -->
        <button 
          @click.stop="handleCheckout"
          type="button"
          class="flex-1 bg-primary text-white text-[11px] font-raleway font-bold uppercase tracking-[0.2em] hover:bg-opacity-90 transition-all shadow-md disabled:bg-gray-400 cursor-pointer"
          :disabled="product.stock <= 0"
        >

          Checkout

        </button>

      </div>

    </div>

  </div>
</template>