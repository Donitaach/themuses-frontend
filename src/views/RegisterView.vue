<script setup lang="ts">

// vue
import { reactive } from 'vue'

// vue router
import { useRouter } from 'vue-router'

// auth store
import { useAuthStore } from '@/stores/auth'

// router
const router = useRouter()

// auth store
const auth = useAuthStore()

/**
 * form state
 */
const form = reactive({

  // username
  name: '',

  // email
  email: '',

  // password
  password: '',
})

/**
 * loading state
 */
const loading = reactive({

  value: false,
})

/**
 * error state
 */
const error = reactive({

  message: '',
})

/**
 * back button
 */
const goBack = () => {

  router.back()
}

/**
 * submit register
 */
const submitRegister = async () => {

  try {

    // loading true
    loading.value = true

    // reset error
    error.message = ''

    // request register
    await auth.register(form)

    // redirect home
    router.push('/')

  } catch (err: any) {

    // tampilkan error
    error.message =
      err.response?.data?.message ||
      'Register gagal'

  } finally {

    // loading false
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen relative flex items-center justify-center px-4">

    <!-- 🌄 BACKGROUND -->
    <div class="absolute inset-0">
      <img
        src="https://picsum.photos/1920/1080?blur=2"
        class="w-full h-full object-cover"
      />

      <div class="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
    </div>

    <!-- 🧾 CARD -->
    <div class="relative bg-light rounded-2xl p-8 w-full max-w-3xl flex gap-8 shadow-xl">

      <!-- LEFT IMAGE -->
      <div class="w-1/2 hidden md:block">
        <img
          src="https://picsum.photos/500/700"
          class="rounded-xl w-full h-full object-cover"
        />
      </div>

      <!-- RIGHT FORM -->
      <div class="w-full md:w-1/2 flex flex-col h-[500px]">

        <!-- 🔙 BACK -->
        <button
          @click="goBack"
          class="text-sm text-primary mb-4 hover:underline text-left"
        >
          ← Back
        </button>

        <!-- 🏷 TITLE -->
        <div class="mb-8">

          <h1 class="font-playfair text-3xl text-primary font-semibold">
            Get Started
          </h1>

          <p
            class="text-gray-500 text-sm mt-1"
            style="padding-bottom: 50px;"
          >
            Welcome to The Muses — Let's get started
          </p>
        </div>

        <!-- 🧾 FORM -->
        <div class="flex flex-col gap-5 flex-grow">

          <!-- USERNAME -->
          <div>

            <label class="text-sm text-gray-600 mb-1 block">
              Username
            </label>

            <input
              v-model="form.name"
              type="text"
              placeholder="Username"
              class="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 text-primary"
            />
          </div>

          <!-- EMAIL -->
          <div>

            <label class="text-sm text-gray-600 mb-1 block">
              Email
            </label>

            <input
              v-model="form.email"
              type="email"
              placeholder="example@gmail.com"
              class="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 text-primary"
            />
          </div>

          <!-- PASSWORD -->
          <div>

            <label class="text-sm text-gray-600 mb-1 block">
              Password
            </label>

            <input
              v-model="form.password"
              type="password"
              placeholder="Password"
              class="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 text-primary"
            />
          </div>

        </div>

        <!-- 🔘 BUTTON -->
        <div class="pt-8">

          <!-- REGISTER BUTTON -->
          <button
            @click="submitRegister"
            class="w-full bg-primary text-light py-3 rounded-full hover:opacity-90 transition"
          >

            {{
              loading.value
                ? 'Loading...'
                : 'Create new account'
            }}

          </button>

          <!-- ERROR -->
          <p
            v-if="error.message"
            class="text-red-500 text-sm text-center mt-4"
          >
            {{ error.message }}
          </p>

          <!-- LOGIN LINK -->
          <p class="text-sm text-center text-gray-500 mt-4">

            Already have account?

            <router-link
              to="/signin"
              class="text-primary underline ml-1"
            >
              Login
            </router-link>

          </p>

        </div>

      </div>

    </div>

  </div>
</template>