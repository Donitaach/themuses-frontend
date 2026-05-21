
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

<!-- SIDEBAR PROFILE -->
<aside
  class="
    w-full
    lg:w-[300px]
    lg:h-screen
    bg-primary
    text-white
    flex
    flex-col
    md:flex-row
    lg:flex-col
    justify-between
    items-start
    md:items-center
    lg:items-start
    gap-8
    md:gap-4
    px-6
    py-8
    md:px-8
    lg:px-10
    lg:py-14
    shrink-0
    border-b
    lg:border-b-0
    lg:border-r
    border-white/5
  "
>
  <div class="w-full flex flex-col md:flex-row lg:flex-col md:items-center lg:items-start md:justify-between lg:justify-start md:gap-8">
    
    <!-- BACK BUTTON -->
    <button
      @click="router.back()"
      class="
        text-[10px]
        tracking-[0.4em]
        opacity-40
        hover:opacity-100
        transition
        uppercase
        block
        text-left
        mb-6
        md:mb-0
        lg:mb-10
      "
    >
      ← Back
    </button>

    <!-- BRANDING -->
    <div class="mb-8 md:mb-0 lg:mb-16">
      <h1
        class="
          font-playfair
          text-3xl
          lg:text-4xl
          leading-none
          mb-2
        "
      >
        The Muses
      </h1>
      <p
        class="
          text-[9px]
          tracking-[0.5em]
          uppercase
          opacity-40
        "
      >
        Fine Jewelry
      </p>
    </div>

    <!-- NAVIGATION -->
    <nav class="flex md:flex-row lg:flex-col gap-8 md:gap-10 mt-2 md:mt-0 lg:mt-10">
      
      <!-- PROFILE (ACTIVE) -->
      <div class="group cursor-default">
        <p
          class="
            text-[9px]
            uppercase
            tracking-[0.3em]
            text-accent/60
            mb-1
            lg:mb-3
          "
        >
          01
        </p>
        <span
          class="
            text-lg
            lg:text-xl
            font-light
            tracking-[0.1em]
            border-b
            border-accent
            pb-1
            lg:pb-2
          "
        >
          Profile
        </span>
      </div>

      <!-- ORDERS (LINK) -->
      <router-link
        to="/orders"
        class="
          block
          opacity-30
          hover:opacity-100
          transition
        "
      >
        <p
          class="
            text-[9px]
            uppercase
            tracking-[0.3em]
            mb-1
            lg:mb-3
          "
        >
          02
        </p>
        <span
          class="
            text-lg
            lg:text-xl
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
    class="
      flex
      items-center
      gap-4
      hover:opacity-80
      transition
      mt-4
      md:mt-0
      lg:mt-16
      pt-4
      md:pt-0
      lg:pt-8
      w-full
      md:w-auto
      border-t
      md:border-t-0
      lg:border-t
      border-white/10
    "
  >
    <div class="w-8 lg:w-10 h-[1px] bg-red-500/50 hidden sm:block" />
    <span
      class="
        text-[10px]
        uppercase
        tracking-[0.4em]
        text-red-500
        font-bold
      "
    >
      Logout
    </span>
  </button>
</aside>

    <!-- MAIN -->
    <main class="flex-1 flex flex-col">

      <!-- COVER -->
      <div
        class="
          h-32
          relative
          overflow-hidden
        "
      >

        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2000"
          class="
            w-full
            h-full
            object-cover
            grayscale-[15%]
            opacity-90
          "
        />

        <div
          class="
            absolute
            inset-0
            bg-gradient-to-t
            from-[#FBFBFB]
            to-transparent
          "
        />

      </div>

      <!-- CONTENT -->
      <div
        class="
          flex-1
          px-6
          sm:px-8
          lg:px-20
          -mt-12
          pb-10
          relative
          z-10
          flex
          flex-col
          lg:flex-row
          gap-10
        "
      >

        <!-- PROFILE CARD -->
        <div
          class="
            w-full
            lg:w-[260px]
            bg-white
            rounded-[2rem]
            shadow-sm
            p-8
            flex
            flex-col
            items-center
            shrink-0
          "
        >

          <div
            class="
              relative
              w-28
              h-28
              mb-5
              cursor-pointer
            "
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
              class="
                w-full
                h-full
                object-cover
                rounded-full
                ring-[6px]
                ring-slate-50
              "
            />

            <input
              type="file"
              ref="fileInput"
              class="hidden"
              @change="handleFileUpload"
              accept="image/*"
            />

          </div>

          <h2
            class="
              font-playfair
              text-2xl
              italic
              text-primary
            "
          >
            {{ form.name || 'User' }}
          </h2>

          <p
            class="
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-slate-400
              text-center
            "
          >
            {{ form.email }}
          </p>

        </div>

        <!-- FORM -->
        <div
          class="
            flex-1
            bg-white
            rounded-[2rem]
            shadow-sm
            p-8
            lg:p-12
          "
        >

          <header class="mb-10">

            <h3
              class="
                font-playfair
                text-4xl
                italic
                text-primary
                mb-2
              "
            >
              Account Settings
            </h3>

            <p
              class="
                text-[10px]
                uppercase
                tracking-[0.2em]
                text-slate-400
              "
            >
              Personal Information
            </p>

          </header>

          <div
            class="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-y-10
              gap-x-12
            "
          >

            <!-- NAME -->
            <div class="flex flex-col gap-2 w-full lg:max-w-[420px]">

              <label class="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                Full Name
              </label>

              <input
                v-model="form.name"
                type="text"
                class="
                  border-b
                  border-slate-200
                  py-3
                  w-full
                  outline-none
                  focus:border-primary
                "
              />

            </div>

            <!-- EMAIL -->
            <div class="flex flex-col gap-2 w-full lg:max-w-[420px]">

              <label class="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                Email
              </label>

              <input
                v-model="form.email"
                type="email"
                class="
                  border-b
                  border-slate-200
                  py-3
                  w-full
                  outline-none
                  focus:border-primary
                "
              />

            </div>

            <!-- PHONE -->
            <div class="flex flex-col gap-2 w-full lg:max-w-[420px]">

              <label class="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                Phone
              </label>

              <input
                v-model="form.phone"
                type="text"
                class="
                  border-b
                  border-slate-200
                  py-3
                  w-full
                  outline-none
                  focus:border-primary
                "
              />

            </div>

            <!-- ADDRESS -->
            <div class="flex flex-col gap-2 w-full lg:max-w-[420px]">

              <label class="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                Address
              </label>

              <textarea
                v-model="form.address"
                rows="2"
                class="
                  border-b
                  border-slate-200
                  py-3
                  resize-none
                  w-full
                  outline-none
                  focus:border-primary
                "
              />

            </div>

          </div>

          <!-- FOOTER -->

          <div
            class="
              mt-12
              pt-8
              border-t
              border-slate-100
              flex
              flex-col
              sm:flex-row
              justify-between
              items-center
              gap-4
            "
          >

            <span
              v-if="success.message"
              class="
                text-green-600
                text-[10px]
                uppercase
              "
            >
              ✓ {{ success.message }}
            </span>

            <button
              @click="updateProfile"
              :disabled="loading.value"
              class="
                bg-primary
                text-white
                px-10
                py-4
                rounded-full
                w-full
                sm:w-auto
                hover:opacity-90
                transition
              "
            >
              {{
                loading.value
                ? 'Saving...'
                : 'Save Changes'
              }}
            </button>

          </div>

        </div>

      </div>

    </main>

  </div>
</template>