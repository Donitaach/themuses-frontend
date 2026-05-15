<script setup lang="ts">

// vue
import { onMounted } from 'vue'

// router
import { useRoute } from "vue-router"

// auth store
import { useAuthStore } from '@/stores/auth'

// components
import NavBar from "@/components/layouts/NavBar.vue"
import Footer from "@/components/layouts/Footer.vue"

/**
 * route
 */
const route = useRoute()

/**
 * auth store
 */
const auth = useAuthStore()

/**
 * load user login
 */
onMounted(async () => {

  /**
   * kalau ada token login
   */
  if (auth.token) {

    // ambil profile user
    await auth.getProfile()
  }
})
</script>

<template>

  <div class="min-h-screen flex flex-col font-raleway bg-light">

    <!-- NAVBAR -->
    <NavBar v-if="!route.meta.hideNavBar" />

    <!-- CONTENT -->
    <main class="flex-1">

      <router-view />

    </main>

    <!-- FOOTER -->
    <Footer />

  </div>

</template>