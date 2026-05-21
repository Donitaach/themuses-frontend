<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/productStore'
import { useCartStore } from '@/stores/cartStore'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()

// Mengambil ID dari URL dan mencari data di store
const productId = computed(() => route.params.id as string)
const product = computed(() => productStore.products.find(p => p.id === Number(productId.value)))

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('id-ID').format(value)
}

// Fungsi Tambah ke Keranjang terintegrasi ke Store
const handleAddToCart = async () => {
  if (!product.value) return false
  const res = await cartStore.addToCart(product.value)
  if (!res.success) {
    alert(res.message)
    return false
  }
  return true
}

// Fungsi Amankan Pembelian (Langsung menuju halaman checkout)
const handleSecurePurchase = async () => {
  const isAdded = await handleAddToCart()
  if (isAdded) {
    router.push('/checkout')
  }
}

onMounted(async () => {
  // Pastikan data produk tersedia saat halaman dibuka
  if (productStore.products.length === 0) {
    await productStore.fetchProducts()
  }
})
</script>

<template>
  <main v-if="product" class="min-h-[calc(100vh-80px)] bg-[#FDFDFD] font-raleway flex items-center justify-center p-6 md:p-12">
    <div class="max-w-5xl w-full bg-white shadow-[0_40px_100px_rgba(0,0,0,0.02)] rounded-[40px] p-8 md:p-16 relative overflow-hidden">
      
      <nav class="mb-12">
        <router-link to="/katalog" class="group inline-flex items-center text-primary/40 hover:text-primary transition-all duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span class="text-[10px] font-bold uppercase tracking-[0.4em] ml-3">Back to Collection</span>
        </router-link>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div class="flex justify-center">
          <div class="relative w-full max-w-[380px] lg:max-w-none shadow-[0_20px_60px_rgba(0,0,0,0.06)] rounded-3xl overflow-hidden group">
            <div class="aspect-[4/5] overflow-hidden bg-gray-50">
              <img :src="product.image_url" :alt="product.name" class="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
            </div>
          </div>
        </div>

        <div class="space-y-10">
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <span class="w-8 h-[1px] bg-accent"></span>
              <p class="text-[10px] font-bold tracking-[0.5em] text-accent uppercase">{{ product.gemstone }} Edition</p>
            </div>
            <h1 class="font-playfair text-4xl lg:text-6xl text-primary font-medium leading-[1.1] tracking-tight">
              {{ product.name }}
            </h1>
          </div>

          <div class="font-playfair text-primary border-b border-secondary/10 pb-8">
            <span class="text-4xl lg:text-5xl font-light tracking-tighter">
              <span class="text-xl opacity-30 mr-2 italic">IDR</span>{{ formatPrice(product.price) }}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-y-8 gap-x-12">
            <div v-for="(label, key) in { Material: 'material', Stone: 'gemstone', Size: 'size', Weight: 'weight' }" :key="key">
              <p class="text-secondary text-[9px] uppercase tracking-[0.2em] font-bold opacity-50">{{ key }}</p>
              <p class="text-primary text-[13px] font-semibold tracking-wide uppercase">
                {{ key === 'Weight' ? product.weight + 'g' : (product[label as keyof typeof product] === '-' ? 'Universal' : product[label as keyof typeof product]) }}
              </p>
            </div>
          </div>

          <p class="text-primary/60 text-[13px] leading-[1.8] font-light max-w-md italic border-l-2 border-accent/20 pl-4">
            {{ product.description }}. Ditempa dengan ketelitian tinggi oleh pengrajin profesional untuk kilau abadi.
          </p>

          <div class="flex gap-4 pt-6">
            <button 
              @click="handleAddToCart" 
              class="flex-1 py-5 rounded-full border border-primary/10 text-primary font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-secondary/5 transition-all active:scale-95 cursor-pointer"
            >
              Add to Cart
            </button>
            <button 
              @click="handleSecurePurchase" 
              class="flex-[1.8] py-5 rounded-full bg-primary text-white font-bold text-[10px] uppercase tracking-[0.3em] hover:shadow-xl transition-all active:scale-95 cursor-pointer"
            >
              Secure Purchase
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>

  <div v-else class="min-h-screen flex items-center justify-center bg-[#FDFDFD]">
    <p class="font-playfair text-primary/40 text-[10px] tracking-[0.5em] uppercase italic animate-pulse">Curating Details</p>
  </div>
</template>

<style scoped>
main {
  animation: fadeIn 1.2s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>