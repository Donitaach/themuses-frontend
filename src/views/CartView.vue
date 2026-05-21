<script setup lang="ts">
import { computed, onMounted } from "vue"
import { storeToRefs } from "pinia"
import { useCartStore } from "@/stores/cartStore"
import { useRouter, RouterLink } from "vue-router"

// 1. Import Composable langsung di file utama
import { useCartQuantity } from "@/composables/useCartQuantity"

const cartStore = useCartStore()
const router = useRouter()

const { items, subtotalSelected, loading } = storeToRefs(cartStore)

// 2. Panggil Composable di tingkat teratas script setup
const { isUpdating, handleIncrease, handleDecrease } = useCartQuantity(cartStore)

onMounted(async () => {
  await cartStore.loadCart()
})

const formatPrice = (value: number): string => {
  return value.toLocaleString("id-ID")
}

const isAllSelected = computed(() => {
  return (
    items.value.length > 0 &&
    items.value.every((item) => item.selected)
  )
})

const handleProceedToCheckout = () => {
  if (subtotalSelected.value === 0) {
    alert("Silakan pilih/centang minimal satu perhiasan untuk melanjutkan.")
    return
  }
  router.push('/checkout')
}
</script>

<template>
  <div class="min-h-screen bg-[#FBFBFB] font-raleway text-primary px-6 py-24 flex justify-center">
    <div class="w-full max-w-4xl">
      
      <div class="mb-16 text-center">
        <h1 class="font-playfair text-5xl font-bold italic tracking-tight mb-4">Your Collection</h1>
        <div class="h-0.5 w-24 bg-accent mx-auto"></div>
      </div>

      <div v-if="loading" class="text-center py-20">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto"></div>
        <p class="mt-4 text-secondary tracking-widest uppercase text-xs">Loading Collection...</p>
      </div>

      <div v-else-if="items.length > 0" class="space-y-8">
        
        <div class="hidden md:grid grid-cols-12 gap-8 px-10 py-6 border-b border-secondary/20 text-xs uppercase tracking-[0.2em] font-semibold text-secondary">
          <div class="col-span-1">
            <input type="checkbox" :checked="isAllSelected" @change="cartStore.toggleSelectAll" class="w-5 h-5 accent-primary cursor-pointer rounded border-secondary/30" />
          </div>
          <div class="col-span-5">Product</div>
          <div class="col-span-2 text-center">Quantity</div>
          <div class="col-span-3 text-right">Subtotal</div>
          <div class="col-span-1"></div>
        </div>

        <div class="space-y-6">
          <div
            v-for="item in items"
            :key="item.id"
            class="group bg-white rounded-2xl border border-secondary/10 p-8 md:p-10 transition-all hover:shadow-xl hover:shadow-primary/5 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div class="col-span-1">
              <input
                type="checkbox"
                :checked="item.selected"
                @change="cartStore.toggleSelect(item.id)"
                class="w-6 h-6 accent-primary cursor-pointer rounded border-secondary/30"
              />
            </div>

            <div class="col-span-5 flex items-center gap-8">
              <div class="h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-accent/10 border border-accent/20">
                <img :src="item.product.image_url" :alt="item.product.name" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div class="space-y-2">
                <h3 class="font-playfair text-xl font-bold leading-tight">{{ item.product.name }}</h3>
                <p class="text-sm text-secondary font-medium tracking-wide">{{ item.product.category }}</p>
                <p class="text-xs text-primary/60 italic">IDR {{ formatPrice(item.product.price) }} / unit</p>
                <p class="text-[10px] uppercase tracking-wider font-bold" :class="item.product.stock <= 5 ? 'text-red-500' : 'text-accent'">
                  Stock: {{ item.product.stock }} available
                </p>
              </div>
            </div>

            <div class="col-span-2 flex flex-col items-center gap-2">
              <div 
                class="flex items-center border border-secondary/30 rounded-full p-1.5 bg-[#FBFBFB] shadow-inner"
                :class="{'opacity-40 pointer-events-none': isUpdating}"
              >
                <button
                  @click="handleDecrease(item)"
                  :disabled="item.quantity <= 1"
                  class="w-10 h-10 flex items-center justify-center hover:bg-accent rounded-full transition-colors text-primary disabled:opacity-20 cursor-pointer"
                >
                  <span class="text-xl">−</span>
                </button>
                <span class="w-10 text-center font-bold text-lg">{{ item.quantity }}</span>
                <button
                  @click="handleIncrease(item)"
                  :disabled="item.quantity >= item.product.stock"
                  class="w-10 h-10 flex items-center justify-center rounded-full transition-colors text-primary cursor-pointer disabled:opacity-20"
                >
                  <span class="text-xl">+</span>
                </button>
              </div>
              <p v-if="item.quantity >= item.product.stock" class="text-[9px] text-red-500 font-bold uppercase tracking-tighter animate-pulse">
                Max Stock Reached
              </p>
            </div>

            <div class="col-span-3 text-right">
              <p class="font-playfair text-2xl font-bold text-primary">
                IDR {{ formatPrice(item.product.price * item.quantity) }}
              </p>
            </div>

            <div class="col-span-1 flex justify-end">
              <button
                @click="cartStore.removeItem(item.id)"
                class="p-3 text-secondary hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                title="Hapus Item"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div class="mt-12 bg-primary rounded-[2.5rem] p-10 md:p-14 text-light flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl shadow-primary/20">
          <div class="text-center md:text-left space-y-3">
            <p class="text-accent/60 uppercase tracking-[0.3em] text-xs font-semibold">Selected Subtotal</p>
            <h2 class="font-playfair text-4xl md:text-5xl font-bold leading-none">IDR {{ formatPrice(subtotalSelected) }}</h2>
            <p class="text-[10px] text-white/40 italic">Tax and shipping calculated at checkout</p>
          </div>

          <div class="flex flex-col gap-4 w-full md:w-auto">
            <button
              @click="handleProceedToCheckout"
              :disabled="subtotalSelected === 0"
              :class="subtotalSelected === 0 ? 'opacity-40 bg-slate-500 cursor-not-allowed' : 'bg-accent hover:bg-white text-primary hover:scale-105 active:scale-95 cursor-pointer'"
              class="px-12 py-5 rounded-full font-bold text-lg text-center transition-all transform shadow-xl select-none"
            >
              Proceed to Checkout
            </button>
            <button @click="cartStore.clearCart()" class="text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-red-400 transition-colors cursor-pointer">
              Clear Entire Cart
            </button>
          </div>
        </div>

      </div>

      <div v-else class="text-center py-32 bg-white rounded-3xl border border-secondary/10 shadow-sm">
        <div class="mb-8 opacity-20">
           <svg class="mx-auto w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
           </svg>
        </div>
        <p class="font-playfair text-2xl text-secondary">Your collection is empty.</p>
        <RouterLink 
          to="/katalog" 
          class="mt-10 inline-block text-primary font-bold underline tracking-[0.5em] uppercase text-xs hover:text-accent transition-all duration-300"
        >
          Discover Pieces
        </RouterLink>
      </div>

    </div>
  </div>
</template>