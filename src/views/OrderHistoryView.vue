<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useOrderStore } from '@/stores/order'

const router = useRouter()
const authStore = useAuthStore()
const orderStore = useOrderStore()

// State untuk pencarian & navigasi halaman
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 3 // Membatasi hanya 3 item per halaman

onMounted(async () => {
  await orderStore.getOrders()
})

// Logika Filter Pencarian
const filteredOrders = computed(() => {
  if (!searchQuery.value) return orderStore.orders
  
  const query = searchQuery.value.toLowerCase()
  return orderStore.orders.filter(order => {
    return (
      order.id.toString().toLowerCase().includes(query) ||
      order.status.toLowerCase().includes(query) ||
      order.items.some(item => item.product?.name.toLowerCase().includes(query))
    )
  })
})

// Logika Pagination (Membatasi hanya 3 item per halaman)
const paginatedOrders = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredOrders.value.slice(start, end)
})

// Menghitung total halaman
const totalPages = computed(() => {
  return Math.ceil(filteredOrders.value.length / itemsPerPage)
})

// Reset halaman ke 1 jika user mengetik di pencarian
const handleSearchInput = () => {
  currentPage.value = 1
}

const logout = async () => {
  await authStore.logout()
  router.push('/login')
}

const getStatusColor = (status: string) => {
  switch (status.toUpperCase()) {
    case 'PAID': return 'text-green-600 bg-green-50'
    case 'PENDING': return 'text-amber-600 bg-amber-50'
    case 'EXPIRED': return 'text-red-600 bg-red-50'
    default: return 'text-slate-600 bg-slate-50'
  }
}
</script>

<template>
<div
  class="
    min-h-screen
    bg-[#FBFBFB]
    flex
    flex-col
    lg:flex-row
    font-raleway
    text-slate-800
  "
>

  <aside
    class="w-full lg:w-[300px] lg:h-screen bg-primary text-white flex flex-col md:flex-row lg:flex-col justify-between items-start md:items-center lg:items-start gap-8 md:gap-4 px-6 py-8 md:px-8 lg:px-10 lg:py-14 shrink-0 border-b lg:border-b-0 lg:border-r border-white/5"
  >
    <div class="w-full flex flex-col md:flex-row lg:flex-col md:items-center lg:items-start md:justify-between lg:justify-start md:gap-8">
      <button @click="router.back()" class="text-[10px] tracking-[0.4em] opacity-40 hover:opacity-100 transition uppercase block text-left mb-6 md:mb-0 lg:mb-10 cursor-pointer">
        ← Back
      </button>

      <div class="mb-8 md:mb-0 lg:mb-16">
        <h1 class="font-playfair text-3xl lg:text-4xl leading-none mb-2">The Muses</h1>
        <p class="text-[9px] tracking-[0.5em] uppercase opacity-40">Fine Jewelry</p>
      </div>

      <nav class="flex md:flex-row lg:flex-col gap-8 md:gap-10 mt-2 md:mt-0 lg:mt-10">
        <router-link to="/profile" class="block opacity-30 hover:opacity-100 transition">
          <p class="text-[9px] uppercase tracking-[0.3em] mb-1 lg:mb-3">01</p>
          <span class="text-lg lg:text-xl font-light tracking-[0.1em]">Profile</span>
        </router-link>
        <div class="group cursor-default">
          <p class="text-[9px] uppercase tracking-[0.3em] text-accent/60 mb-1 lg:mb-3">02</p>
          <span class="text-lg lg:text-xl font-light tracking-[0.1em] border-b border-accent pb-1 lg:pb-2">Orders</span>
        </div>
      </nav>
    </div>

    <button @click="logout" class="flex items-center gap-4 hover:opacity-80 transition mt-4 md:mt-0 lg:mt-16 pt-4 md:pt-0 lg:pt-8 w-full md:w-auto border-t md:border-t-0 lg:border-t border-white/10 cursor-pointer">
      <div class="w-8 lg:w-10 h-[1px] bg-red-500/50 hidden sm:block" />
      <span class="text-[10px] uppercase tracking-[0.4em] text-red-500 font-bold">Logout</span>
    </button>
  </aside>

  <main class="flex-1 overflow-y-auto px-6 py-8 sm:px-8 lg:px-20 lg:py-16">
    <div class="max-w-6xl mx-auto">

      <header class="flex flex-col lg:flex-row justify-between gap-6 mb-10">
        <div>
          <h2 class="text-3xl lg:text-5xl font-playfair text-primary italic mb-2">Order History</h2>
          <p class="text-sm text-secondary">Review and track your purchases</p>
        </div>

        <div class="relative">
          <input
            v-model="searchQuery"
            @input="handleSearchInput"
            type="text"
            placeholder="Search orders..."
            class="w-full lg:w-72 bg-white rounded-full border border-slate-200 py-4 pl-12 pr-6 text-sm outline-none focus:border-primary shadow-sm"
          />
          <svg class="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </header>

      <div class="lg:hidden space-y-5">
        <div
          v-for="(order, index) in paginatedOrders"
          :key="order.id"
          class="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 select-none"
        >
          <div class="flex justify-between items-center mb-4">
            <p class="font-mono text-sm font-semibold">
              #{{ filteredOrders.length - ((currentPage - 1) * itemsPerPage + index) }}
            </p>
            <span :class="['px-3 py-1 rounded-full text-[10px] font-bold', getStatusColor(order.status)]">
              {{ order.status }}
            </span>
          </div>

          <div class="mb-4">
            <p class="text-sm font-medium mb-1 text-slate-700">{{ order.items[0]?.product?.name || 'Unknown Item' }}</p>
            <p class="text-xs text-slate-400">{{ new Date(order.created_at).toLocaleDateString() }}</p>
          </div>

          <p class="font-bold text-primary text-right">
            Rp {{ order.total_price.toLocaleString() }}
          </p>
        </div>
      </div>

      <div class="hidden lg:block bg-white rounded-[2rem] shadow-sm overflow-hidden border border-slate-100">
        <table class="w-full border-collapse">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100">
              <th class="py-6 px-8 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Order No</th>
              <th class="py-6 px-8 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Date</th>
              <th class="py-6 px-8 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Items</th>
              <th class="py-6 px-8 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Total</th>
              <th class="py-6 px-8 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(order, index) in paginatedOrders"
              :key="order.id"
              class="border-b border-slate-100/80 transition-colors last:border-none select-none"
            >
              <td class="py-6 px-8 font-medium">
                #{{ filteredOrders.length - ((currentPage - 1) * itemsPerPage + index) }}
              </td>
              <td class="py-6 px-8 text-slate-500">{{ new Date(order.created_at).toLocaleDateString() }}</td>
              <td class="py-6 px-8 font-medium text-slate-700">
                {{ order.items[0]?.product?.name || 'Unknown Item' }}
              </td>
              <td class="py-6 px-8 font-bold text-primary">Rp {{ order.total_price.toLocaleString() }}</td>
              <td class="py-6 px-8">
                <span :class="['px-3 py-1 rounded-full text-[10px] font-bold inline-block', getStatusColor(order.status)]">
                  {{ order.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="totalPages > 1" class="flex items-center justify-between mt-8 px-4">
        <p class="text-xs text-slate-400">
          Showing Page {{ currentPage }} of {{ totalPages }}
        </p>
        <div class="flex items-center gap-2">
          <button
            @click="currentPage--"
            :disabled="currentPage === 1"
            class="p-2 rounded-full border border-slate-200 bg-white shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <svg class="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            @click="currentPage++"
            :disabled="currentPage === totalPages"
            class="p-2 rounded-full border border-slate-200 bg-white shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <svg class="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  </main>
</div>
</template>