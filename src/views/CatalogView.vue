<script setup lang="ts">

/* ================= IMPORTS ================= */

import { ref, computed, onMounted } from 'vue'

import CatalogSection from '@/components/CatalogSection.vue'

import type { Product } from '@/types/product'

import { getProducts } from '@/services/productService'


/* ================= STATE ================= */

const products = ref<Product[]>([])

const searchQuery = ref<string>('')

const selectedCategory = ref<string>('All')


/* ================= CATEGORY LIST ================= */

const categories: string[] = [
  'All',
  'Ring',
  'Bracelet',
  'Necklace',
  'Earrings'
]


/* ================= CATEGORY MAPPING ================= */
/*
  Mapping category UI (English)
  ke data backend/API (Indonesia)
*/

const categoryMapping: Record<string, string> = {
  Ring: 'Cincin',
  Bracelet: 'Gelang',
  Necklace: 'Kalung',
  Earrings: 'Anting'
}


/* ================= FETCH PRODUCTS ================= */

const fetchProducts = async (): Promise<void> => {
  try {
    products.value = await getProducts()
  } catch (error) {
    console.error('Failed to fetch products:', error)
  }
}


/* ================= FILTER PRODUCTS ================= */

const filteredProducts = computed<Product[]>(() => {
  
  return products.value.filter((product) => {

    /* Search Query */
    const keyword = searchQuery.value.toLowerCase()

    /* Product Name */
    const productName = product.name.toLowerCase()

    /* Search Matching */
    const matchesSearch = productName.includes(keyword)

    /* Category Translation */
    const mappedCategory =
      categoryMapping[selectedCategory.value] || ''

    /* Category Matching */
    const matchesCategory =
      selectedCategory.value === 'All' ||
      productName.includes(mappedCategory.toLowerCase()) ||
      productName.includes(selectedCategory.value.toLowerCase())

    /* Final Result */
    return matchesSearch && matchesCategory
  })
})


/* ================= RESET FILTER ================= */

const resetFilters = (): void => {
  searchQuery.value = ''
  selectedCategory.value = 'All'
}


/* ================= LIFECYCLE ================= */

onMounted(() => {
  fetchProducts()
})

</script>

<template>
  <!-- Main Container -->
  <div class="min-h-screen overflow-x-hidden bg-white">

    <!-- ================= HERO SECTION ================= -->
    <section class="relative h-[40vh] w-full overflow-hidden md:h-[50vh]">
      
      <!-- Hero Background Image -->
      <img
        src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070"
        alt="Hero Banner"
        class="h-full w-full object-cover"
      />

      <!-- Overlay Content -->
      <div class="absolute inset-0 flex items-center bg-primary/20 px-8 md:px-20">
        <div class="mx-auto w-full max-w-7xl">

          <!-- Small Label -->
          <p
            class="mb-4 font-raleway text-xs font-bold uppercase tracking-[0.5em] text-accent"
          >
            The Muses Atelier
          </p>

          <!-- Main Heading -->
          <h1
            class="font-playfair text-5xl leading-tight text-white md:text-7xl"
          >
            Timeless <br />
            Elegance
          </h1>

          <!-- Decorative Line -->
          <div class="mt-6 h-0.5 w-20 bg-accent"></div>
        </div>
      </div>
    </section>

    <!-- ================= PRODUCT SECTION ================= -->
    <section class="mx-auto max-w-7xl px-8 py-20 md:px-16">

      <!-- ================= FILTER & SEARCH ================= -->
      <div
        class="mb-20 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center"
      >

        <!-- Category Filter -->
        <div
          class="no-scrollbar flex w-full gap-3 overflow-x-auto pb-4 lg:w-auto"
        >
          <button
            v-for="category in categories"
            :key="category"
            @click="selectedCategory = category"
            :class="[
              'whitespace-nowrap rounded-sm border px-8 py-2.5 font-raleway text-[10px] font-bold uppercase tracking-[0.2em] transition-all',
              selectedCategory === category
                ? 'border-primary bg-primary text-white shadow-lg'
                : 'border-gray-200 text-gray-400 hover:border-primary hover:text-primary'
            ]"
          >
            {{ category }}
          </button>
        </div>

        <!-- Search Input -->
        <div class="group relative w-full lg:w-96">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search Collections..."
            class="w-full border-b border-gray-200 py-3 pl-2 pr-10 font-raleway text-[11px] uppercase tracking-widest text-primary focus:border-primary focus:outline-none"
          />

          <!-- Search Icon -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="absolute right-2 top-4 h-4 w-4 text-gray-300 transition-colors group-focus-within:text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <!-- ================= PRODUCT GRID ================= -->
      <div
        v-if="filteredProducts.length > 0"
        class="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4"
      >
        <!-- Product Card -->
        <CatalogSection
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- ================= EMPTY STATE ================= -->
      <div
        v-else
        class="mt-10 border-y border-gray-50 py-40 text-center"
      >
        <h3 class="font-playfair text-2xl italic text-gray-300">
          No pieces matching your criteria.
        </h3>

        <button
          @click="resetFilters"
          class="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-primary underline"
        >
          View All
        </button>
      </div>
    </section>

    <!-- ================= BRAND STORY SECTION ================= -->
    <section
      class="border-t border-gray-100 bg-gray-50 px-8 py-24 md:px-16"
    >
      <div
        class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 lg:grid-cols-2"
      >

        <!-- Left Content -->
        <div class="order-2 space-y-8 lg:order-1">

          <!-- Badge -->
          <div
            class="inline-block border border-secondary px-4 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-secondary"
          >
            Handcrafted
          </div>

          <!-- Heading -->
          <h2
            class="font-playfair text-4xl italic leading-tight text-primary md:text-6xl"
          >
            Shine Like <br />
            She Means It
          </h2>

          <!-- Description -->
          <p
            class="max-w-md font-raleway text-sm leading-loose text-gray-500"
          >
            Mulai dari sketsa tangan hingga pemilihan berlian yang teliti,
            setiap potongan dari <strong>The Muses</strong> membawa cerita
            tentang dedikasi dan kemewahan yang abadi.
          </p>

          <!-- CTA -->
          <div class="flex items-center gap-6 pt-4">
            <div class="h-[1px] w-12 bg-primary"></div>

            <a
              href="#"
              class="text-[11px] font-bold uppercase tracking-[0.3em] transition-colors hover:text-accent"
            >
              Learn Our Craft
            </a>
          </div>
        </div>

        <!-- Right Image -->
        <div class="relative order-1 lg:order-2">
          <div
            class="relative z-10 aspect-square overflow-hidden rounded-sm shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1920"
              alt="Brand Story"
              class="h-full w-full object-cover"
            />
          </div>

          <!-- Decorative Border -->
          <div
            class="absolute -right-6 -top-6 -z-0 h-full w-full border border-accent/30"
          ></div>
        </div>
      </div>
    </section>

    <!-- ================= FOOTER ================= -->
    <footer class="border-t border-gray-100 py-12 text-center">
      <p
        class="font-raleway text-[9px] uppercase tracking-[0.4em] text-gray-400"
      >
        The Muses — Fine Jewelry Excellence
      </p>
    </footer>
  </div>
</template>