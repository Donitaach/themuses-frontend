
<script setup lang="ts">
import { reactive, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'

const router = useRouter()
const auth = useAuthStore()

/**
 * file input
 */
const fileInput = ref<HTMLInputElement | null>(null)

/**
 * selected image file
 */
const selectedFile = ref<File | null>(null)

/**
 * form
 */
const form = reactive({
  name: '',
  email: '',
  phone: '',
  address: '',
  avatar: ''
})

/**
 * loading state
 */
const loading = reactive({
  value: false
})

/**
 * success state
 */
const success = reactive({
  message: ''
})

/**
 * GET PROFILE
 */
const getProfile = async () => {

  try {

    const response = await api.get('/profile')

    const user = response.data.user

    /**
     * update pinia
     */
    auth.user = user

    /**
     * update form
     */
    form.name = user.name || ''
    form.email = user.email || ''
    form.phone = user.phone || ''
    form.address = user.address || ''
    form.avatar = user.avatar || ''

  } catch (error) {

    console.log(error)
  }
}

/**
 * mounted
 */
onMounted(() => {

  getProfile()
})

/**
 * open file input
 */
const triggerFileUpload = () => {

  fileInput.value?.click()
}

/**
 * HANDLE FILE UPLOAD
 */
const handleFileUpload = (event: Event) => {

  const file = (event.target as HTMLInputElement).files?.[0]

  if (file) {

    /**
     * save original file
     */
    selectedFile.value = file

    /**
     * preview image
     */
    form.avatar = URL.createObjectURL(file)
  }
}

/**
 * UPDATE PROFILE
 */
const updateProfile = async () => {

  try {

    /**
     * loading
     */
    loading.value = true

    /**
     * form data
     */
    const formData = new FormData()

    /**
     * laravel method spoofing
     */
    formData.append('_method', 'PUT')

    /**
     * form fields
     */
    formData.append('name', form.name)
    formData.append('email', form.email)
    formData.append('phone', form.phone)
    formData.append('address', form.address)

    /**
     * upload avatar
     */
    if (selectedFile.value) {

      formData.append(
        'avatar',
        selectedFile.value
      )
    }

    /**
     * request update profile
     */
    const response = await api.post(

      '/profile',

      formData,

      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    )

    /**
     * updated user
     */
    const updatedUser = response.data.user

    /**
     * update pinia
     */
    auth.user = updatedUser

    /**
     * update realtime form
     */
    form.name = updatedUser.name || ''
    form.email = updatedUser.email || ''
    form.phone = updatedUser.phone || ''
    form.address = updatedUser.address || ''
    form.avatar = updatedUser.avatar || ''

    /**
     * success message
     */
    success.message = 'Changes saved'

    /**
     * remove success
     */
    setTimeout(() => {

      success.message = ''

    }, 3000)

  } catch (error: any) {

    console.log(error)

    /**
     * backend error
     */
    if (error.response) {

      console.log(error.response.data)
    }

  } finally {

    loading.value = false
  }
}

/**
 * LOGOUT
 */
const logout = async () => {

  try {

    await api.post('/logout')

  } catch (error) {

    console.log(error)
  }

  auth.logout()

  router.push('/signin')
}
</script>

<template>
  <div class="h-screen bg-[#FBFBFB] flex overflow-hidden font-raleway text-slate-800">

    <!-- SIDEBAR -->
    <aside class="w-80 bg-primary text-white flex flex-col justify-between p-12 shrink-0">

      <div>

        <button
          @click="router.back()"
          class="text-[10px] tracking-[0.4em] opacity-40 hover:opacity-100 transition uppercase mb-16 block text-left"
        >
          ← Back
        </button>

        <div class="mb-20">

          <h1 class="font-playfair text-4xl tracking-tight leading-none mb-3">
            The Muses
          </h1>

          <p class="text-[10px] tracking-[0.5em] uppercase opacity-40">
            Fine Jewelry
          </p>
        </div>

        <nav class="space-y-16">

          <div class="group cursor-pointer">

            <p class="text-[10px] uppercase tracking-[0.3em] text-accent/60 mb-4">
              01
            </p>

            <span class="text-xl font-light tracking-[0.1em] border-b border-accent pb-2">
              Profile
            </span>
          </div>

<router-link
  to="/orders"
  class="
    group
    cursor-pointer
    opacity-30
    hover:opacity-100
    transition
    block
  "
>

  <p
    class="
      text-[10px]
      uppercase
      tracking-[0.3em]
      mb-4
    "
  >
    02
  </p>

  <span
    class="
      text-xl
      font-light
      tracking-[0.1em]
    "
  >
    Orders
  </span>

</router-link>

        </nav>
      </div>

      <!-- LOGOUT -->
      <button
        @click="logout"
        class="flex items-center gap-4 group hover:opacity-80 transition mb-4"
      >

        <div class="w-8 h-[1px] bg-red-500/50 group-hover:w-12 transition-all"></div>

        <span class="text-[11px] uppercase tracking-[0.4em] text-red-500 font-bold">
          Logout
        </span>
      </button>
    </aside>

    <!-- MAIN -->
    <main class="flex-1 flex flex-col min-w-0">

      <!-- COVER -->
      <div class="h-32 shrink-0 relative overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2000"
          class="w-full h-full object-cover grayscale-[15%] opacity-90"
        />

        <div class="absolute inset-0 bg-gradient-to-t from-[#FBFBFB] to-transparent"></div>
      </div>

      <!-- CONTENT -->
      <div class="flex-1 px-16 -mt-16 pb-8 relative z-10 flex gap-10 items-start overflow-hidden">

        <!-- PROFILE CARD -->
        <div class="w-64 shrink-0 bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-50 p-8 flex flex-col items-center">

          <!-- AVATAR -->
          <div
            class="relative w-28 h-28 mb-5 group cursor-pointer"
            @click="triggerFileUpload"
          >

            <img
              :src="
                form.avatar
                  ? (
                      form.avatar.startsWith('blob:')
                        ? form.avatar
                        : `http://127.0.0.1:8000/storage/${form.avatar}`
                    )
                  : '/default-avatar.png'
              "
              class="w-full h-full object-cover rounded-full shadow-inner ring-[6px] ring-slate-50"
            />

            <div
              class="absolute inset-0 bg-black/20 rounded-full opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-[9px] uppercase tracking-widest backdrop-blur-[2px]"
            >
              Edit
            </div>

            <input
              type="file"
              ref="fileInput"
              class="hidden"
              @change="handleFileUpload"
              accept="image/*"
            />
          </div>

          <h2 class="font-playfair text-xl text-primary mb-1 text-center italic leading-tight">
            {{ form.name || 'User' }}
          </h2>

          <p class="text-[9px] text-slate-400 uppercase tracking-[0.2em] mb-6 text-center">
            {{ form.email }}
          </p>
        </div>

        <!-- FORM -->
        <div class="flex-1 bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-50 p-12 flex flex-col h-full max-h-[calc(100vh-140px)]">

          <header class="mb-8 shrink-0">

            <h3 class="font-playfair text-3xl text-primary italic mb-1 tracking-tight">
              Account Settings
            </h3>

            <p class="text-[9px] text-slate-400 font-light tracking-[0.1em] uppercase opacity-70">
              Personal Information & Shipping Address
            </p>
          </header>

          <!-- INPUTS -->
          <div class="flex-1 overflow-hidden">

            <div class="grid grid-cols-2 gap-x-10 gap-y-6">

              <!-- NAME -->
              <div class="flex flex-col gap-2">

                <label class="text-[9px] uppercase tracking-[0.4em] font-bold text-slate-400">
                  Full Name
                </label>

                <input
                  v-model="form.name"
                  type="text"
                  class="border-b border-slate-100 py-2 focus:border-primary outline-none transition-all text-sm font-light italic"
                />
              </div>

              <!-- EMAIL -->
              <div class="flex flex-col gap-2">

                <label class="text-[9px] uppercase tracking-[0.4em] font-bold text-slate-400">
                  Email Address
                </label>

                <input
                  v-model="form.email"
                  type="email"
                  class="border-b border-slate-100 py-2 focus:border-primary outline-none transition-all text-sm font-light italic"
                />
              </div>

              <!-- PHONE -->
              <div class="flex flex-col gap-2">

                <label class="text-[9px] uppercase tracking-[0.4em] font-bold text-slate-400">
                  Phone Number
                </label>

                <input
                  v-model="form.phone"
                  type="text"
                  class="border-b border-slate-100 py-2 focus:border-primary outline-none transition-all text-sm font-light italic"
                  placeholder="+62..."
                />
              </div>

              <!-- ADDRESS -->
              <div class="flex flex-col gap-2">

                <label class="text-[9px] uppercase tracking-[0.4em] font-bold text-slate-400">
                  Home Address
                </label>

                <textarea
                  v-model="form.address"
                  rows="2"
                  class="border-b border-slate-100 py-1 focus:border-primary outline-none transition-all text-sm font-light italic resize-none"
                  placeholder="Street, City, Postcode..."
                ></textarea>
              </div>

            </div>
          </div>

          <!-- FOOTER -->
          <div class="mt-4 pt-6 border-t border-slate-50 flex justify-end items-center gap-6 shrink-0">

            <transition name="fade">

              <span
                v-if="success.message"
                class="text-[9px] text-green-600 uppercase tracking-widest italic font-bold"
              >
                ✓ {{ success.message }}
              </span>
            </transition>

            <button
              @click="updateProfile"
              :disabled="loading.value"
              class="bg-primary text-white px-10 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-primary/10"
            >
              {{ loading.value ? 'Saving...' : 'Save Changes' }}
            </button>
          </div>
        </div>

      </div>
    </main>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  display: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

input,
textarea {
  background: transparent;
}
</style>

