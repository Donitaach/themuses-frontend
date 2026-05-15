<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useOrderStore } from '@/stores/order'

const router = useRouter()
const authStore = useAuthStore()
const orderStore = useOrderStore()

// State untuk pencarian
const searchQuery = ref('')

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
  <div class="h-screen bg-[#FBFBFB] flex overflow-hidden font-raleway text-slate-800">
    
    <!-- SIDEBAR -->
    <aside class="w-80 bg-primary text-white flex flex-col justify-between p-12 shrink-0">
      <div>
        <button
          @click="router.push('/')"
          class="text-[10px] tracking-[0.4em] opacity-40 hover:opacity-100 transition uppercase mb-16 block text-left"
        >
          ← Home
        </button>

        <div class="mb-20">
          <h1 class="font-playfair text-4xl tracking-tight leading-none mb-3 italic">
            The Muses
          </h1>
          <p class="text-[10px] tracking-[0.5em] uppercase opacity-40">
            Fine Jewelry
          </p>
        </div>

        <nav class="space-y-16">
          <router-link to="/profile" class="group cursor-pointer opacity-30 hover:opacity-100 transition block">
            <p class="text-[10px] uppercase tracking-[0.3em] mb-4">01</p>
            <span class="text-xl font-light tracking-[0.1em]">Profile</span>
          </router-link>

          <div class="group cursor-pointer">
            <p class="text-[10px] uppercase tracking-[0.3em] text-accent/60 mb-4">02</p>
            <span class="text-xl font-light tracking-[0.1em] border-b border-accent pb-2">
              Orders
            </span>
          </div>
        </nav>
      </div>

      <button @click="logout" class="flex items-center gap-4 group hover:opacity-80 transition mb-4">
        <div class="w-8 h-[1px] bg-red-500/50 group-hover:w-12 transition-all"></div>
        <span class="text-[11px] uppercase tracking-[0.4em] text-red-500 font-bold">Logout</span>
      </button>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="flex-1 overflow-y-auto p-16 lg:p-24">
      <div class="max-w-5xl">
        <header class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 class="text-4xl font-playfair text-primary mb-2">Order History</h2>
            <p class="text-secondary text-sm">Review and track your fine jewelry purchases</p>
          </div>

          <!-- SEARCH INPUT -->
          <div class="relative group">
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Search orders..."
              class="bg-white border border-secondary/10 rounded-full py-3 px-6 pl-12 text-xs focus:outline-none focus:border-accent transition w-full md:w-64 shadow-sm"
            >
            <svg class="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-secondary/40 group-focus-within:text-accent transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </header>

        <!-- TABLE SECTION -->
        <div class="bg-white rounded-3xl border border-secondary/10 shadow-sm overflow-hidden">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/50 border-b border-secondary/10">
                <th class="py-6 px-8 text-[10px] uppercase tracking-[0.2em] font-bold text-secondary">Order ID</th>
                <th class="py-6 px-8 text-[10px] uppercase tracking-[0.2em] font-bold text-secondary">Date</th>
                <th class="py-6 px-8 text-[10px] uppercase tracking-[0.2em] font-bold text-secondary">Items</th>
                <th class="py-6 px-8 text-[10px] uppercase tracking-[0.2em] font-bold text-secondary">Total</th>
                <th class="py-6 px-8 text-[10px] uppercase tracking-[0.2em] font-bold text-secondary">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-secondary/5">
              <tr 
                v-for="order in filteredOrders" 
                :key="order.id" 
                @click="router.push(`/orders/${order.id}`)"
                class="hover:bg-slate-50/30 transition cursor-pointer"
              >
                <td class="py-6 px-8 font-mono text-xs text-primary italic">#{{ order.id.toString().slice(-6).toUpperCase() }}</td>
                <td class="py-6 px-8 text-sm text-slate-500">{{ new Date(order.created_at).toLocaleDateString() }}</td>
                <td class="py-6 px-8">
                  <div class="text-sm">
                    {{ order.items[0]?.product?.name }}
                    <span v-if="order.items.length > 1" class="text-[10px] text-accent font-bold ml-1">
                      +{{ order.items.length - 1 }} more
                    </span>
                  </div>
                </td>
                <td class="py-6 px-8 text-sm font-bold text-primary">
                  Rp {{ order.total_price.toLocaleString() }}
                </td>
                <td class="py-6 px-8">
                  <span :class="['px-3 py-1 rounded-full text-[10px] font-bold tracking-wider', getStatusColor(order.status)]">
                    {{ order.status }}
                  </span>
                </td>
              </tr>

              <!-- EMPTY STATE / NOT FOUND -->
              <tr v-if="filteredOrders.length === 0">
                <td colspan="5" class="py-20 text-center">
                  <p class="text-secondary opacity-40 italic tracking-widest">
                    {{ searchQuery ? 'No matches found for "' + searchQuery + '"' : 'No orders found yet.' }}
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

  </div>
</template>

<style scoped>
main::-webkit-scrollbar {
  width: 4px;
}
main::-webkit-scrollbar-track {
  background: transparent;
}
main::-webkit-scrollbar-thumb {
  background: #E2E8F0;
  border-radius: 10px;
}
</style>