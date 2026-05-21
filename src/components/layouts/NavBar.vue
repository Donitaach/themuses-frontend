<script setup lang="ts">
// vue
import { ref, onMounted, watch } from 'vue'

// router
import { useRouter, useRoute } from 'vue-router'

// auth store
import { useAuthStore } from '@/stores/auth'

// cart store
import { useCartStore } from '@/stores/cartStore'

/**
 * mobile menu state
 */
const isOpen = ref(false)

/**
 * router & route
 */
const router = useRouter()
const route = useRoute()

/**
 * auth store
 */
const auth = useAuthStore()

/**
 * cart store
 */
const cartStore = useCartStore()

/**
 * Tutup sidebar secara otomatis setiap kali rute halaman berpindah
 */
watch(() => route.path, () => {
  isOpen.value = false
})

/**
 * format rupiah
 */
const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID').format(price)
}

/**
 * click profile
 */
const handleProfileClick = () => {
  if (!auth.isAuthenticated) {
    router.push('/signin')
    return
  }
  router.push('/profile')
}

/**
 * click cart
 */
const handleCartClick = () => {
  if (!auth.isAuthenticated) {
    router.push('/signin')
    return
  }
  router.push('/cart')
}

/**
 * load cart
 */
onMounted(async () => {
  if (auth.isAuthenticated) {
    await cartStore.loadCart()
  }
})
</script>

<template>
  <nav class="bg-primary text-light sticky top-0 z-[100] w-full shadow-md font-raleway">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

      <router-link
        to="/"
        class="flex items-center gap-2 font-playfair text-xl hover:text-accent transition-colors z-[110]"
      >
        <span class="font-bold tracking-tight">The Muses</span>
      </router-link>

      <div class="hidden md:flex items-center gap-8 text-sm tracking-widest font-medium">
        <router-link to="/" class="hover:text-accent transition-colors">Home</router-link>
        <router-link to="/katalog" class="hover:text-accent transition-colors">Catalog</router-link>
        <router-link to="/about" class="hover:text-accent transition-colors">About Us</router-link>

        <div class="flex items-center gap-5 ml-4">
          <button
            @click="handleProfileClick"
            class="hover:text-accent transition-transform hover:scale-110 cursor-pointer p-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 0115 0" />
            </svg>
          </button>

          <div class="relative group">
            <button @click="handleCartClick" class="relative hover:text-accent transition-colors block p-1 cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 3h1.386a.75.75 0 01.728.588l.432 2.16M7.5 14.25h9.75l2.25-7.5H6.228m1.272 7.5L5.106 5.748M7.5 14.25L5.106 5.748M7.5 14.25l-1.125 4.5m10.875-4.5l1.125 4.5M9 19.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm9 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
              </svg>
              <span v-if="cartStore.totalItems > 0" class="absolute -top-1 -right-1 bg-accent text-primary text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full ring-2 ring-primary">
                {{ cartStore.totalItems }}
              </span>
            </button>

            <div class="absolute right-0 mt-3 w-80 bg-white text-primary shadow-2xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[110] border border-gray-100">
              <div class="p-4 font-playfair font-bold border-b text-sm italic">Recently Added Items</div>
              <div class="max-h-80 overflow-y-auto">
                <div v-if="cartStore.items.length === 0" class="p-8 text-center text-gray-400 text-xs italic">Your cart is currently empty</div>
                <div v-for="item in cartStore.items" :key="item.id" class="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors border-b border-gray-50">
                  <img v-if="item.product" :src="item.product.image_url" class="w-14 h-14 object-cover rounded-lg shadow-sm" />
                  <div class="flex-1 min-w-0">
                    <p class="text-[11px] font-bold uppercase truncate tracking-wider">{{ item.product?.name }}</p>
                    <p class="text-[10px] text-accent font-bold mt-0.5 italic">IDR {{ formatPrice(item.product?.price || 0) }}</p>
                    <p class="text-[9px] text-gray-400 mt-1">Quantity: {{ item.quantity }}</p>
                  </div>
                </div>
              </div>
              <button @click="handleCartClick" class="w-full py-4 bg-primary text-white text-center text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-opacity-95 transition-colors cursor-pointer">
                View Full Cart
              </button>
            </div>
          </div>
        </div>
      </div> <button
        @click="isOpen = !isOpen"
        class="md:hidden p-2 text-white focus:outline-none z-[110] cursor-pointer"
        aria-label="Toggle Menu"
      >
        <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
        <span v-else class="text-xl font-bold tracking-widest block w-6 h-6 text-center">✕</span>
      </button>

    </div>

    <div
      v-if="isOpen"
      @click="isOpen = false"
      class="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden transition-opacity duration-300 z-[101]"
    ></div>

    <div
      class="fixed top-0 right-0 bottom-0 w-[280px] bg-primary border-l border-white/5 p-8 pt-24 flex flex-col justify-between md:hidden transition-transform duration-300 ease-in-out z-[105]"
      :class="isOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full'"
    >
      <div class="flex flex-col gap-6 text-base tracking-widest font-light">
        <p class="text-[10px] uppercase tracking-[0.4em] text-accent/40 border-b border-white/10 pb-2">Menu</p>
        <router-link to="/" class="hover:text-accent transition-colors py-2">Home</router-link>
        <router-link to="/katalog" class="hover:text-accent transition-colors py-2">Catalog</router-link>
        <router-link to="/about" class="hover:text-accent transition-colors py-2">About Us</router-link>
      </div>

      <div class="space-y-6 border-t border-white/10 pt-6">
        <p class="text-[10px] uppercase tracking-[0.4em] text-accent/40">User Account</p>
        
        <button 
          @click="handleCartClick" 
          class="flex items-center justify-between w-full text-left text-sm tracking-widest font-light py-2 hover:text-accent transition-colors cursor-pointer"
        >
          <span class="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 3h1.386a.75.75 0 01.728.588l.432 2.16M7.5 14.25h9.75l2.25-7.5H6.228m1.272 7.5L5.106 5.748M7.5 14.25L5.106 5.748M7.5 14.25l-1.125 4.5m10.875-4.5l1.125 4.5M9 19.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm9 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            </svg>
            Shopping Cart
          </span>
          <span v-if="cartStore.totalItems > 0" class="bg-accent text-primary text-[10px] font-black px-2 py-0.5 rounded-full">
            {{ cartStore.totalItems }} Items
          </span>
        </button>

        <button 
          @click="handleProfileClick" 
          class="flex items-center gap-3 w-full text-left text-sm tracking-widest font-light py-2 hover:text-accent transition-colors cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 0115 0" />
          </svg>
          {{ auth.isAuthenticated ? 'My Profile' : 'Sign In / Register' }}
        </button>
      </div>
    </div>

  </nav>
</template>