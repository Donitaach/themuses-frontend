import { defineStore } from 'pinia'
import { ref } from 'vue'

/*
|--------------------------------------------------------------------------
| API SERVICE
|--------------------------------------------------------------------------
*/

import api from '@/services/api'

/*
|--------------------------------------------------------------------------
| TYPES
|--------------------------------------------------------------------------
*/

import type {
  CheckoutForm,
  CheckoutResponse
} from '@/types/checkout'

export const useCheckoutStore = defineStore(
  'checkout',
  () => {

    /*
    |--------------------------------------------------------------------------
    | LOADING STATE
    |--------------------------------------------------------------------------
    */

    const loading = ref(false)

    /*
    |--------------------------------------------------------------------------
    | CHECKOUT
    |--------------------------------------------------------------------------
    */

    const checkout = async (
      payload: CheckoutForm
    ) => {

      loading.value = true

      try {

        console.log(
          'CHECKOUT PAYLOAD',
          payload
        )

        /*
        |--------------------------------------------------------------------------
        | REQUEST CHECKOUT
        |--------------------------------------------------------------------------
        */

        const response =
          await api.post<CheckoutResponse>(
            '/checkout',
            payload
          )

        console.log(
          'CHECKOUT RESPONSE',
          response.data
        )

        /*
        |--------------------------------------------------------------------------
        | VALIDATE INVOICE URL
        |--------------------------------------------------------------------------
        */

        if (
          !response.data.invoice_url
        ) {

          alert(
            'Invoice URL not found'
          )

          return
        }

        /*
        |--------------------------------------------------------------------------
        | REDIRECT TO XENDIT
        |--------------------------------------------------------------------------
        */

        window.location.href =
          response.data.invoice_url

      } catch (error: any) {

        console.error(
          'CHECKOUT ERROR',
          error
        )

        alert(
          error?.response?.data?.message ??
          'Checkout failed'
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