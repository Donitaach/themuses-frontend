import { defineStore } from 'pinia'
import { ref } from 'vue'

import api from '@/services/api'

export const useCheckoutStore =
defineStore(
  'checkout',
  () => {

    const loading = ref(false)

    const checkout = async (
      payload: any
    ) => {

      console.log(
        'STORE CHECKOUT CALLED'
      )

      loading.value = true

      try {

        console.log(
          'SEND TO BACKEND',
          payload
        )

        const response =
          await api.post(
            '/checkout',
            payload
          )

        console.log(
          'BACKEND RESPONSE',
          response.data
        )

        /*
          redirect xendit
        */
        window.location.href =
          response.data.invoice_url

      } catch (error) {

        console.error(
          'CHECKOUT ERROR',
          error
        )

      } finally {

        loading.value = false
      }
    }

    return {

      loading,

      checkout
    }
  }
)