import { defineStore } from 'pinia'

import { ref } from 'vue'

import api from '@/services/api'

import type { Order }
from '@/types/order'

export const useOrderStore =
defineStore(
  'order',
  () => {

    /*
    |--------------------------------------------------------------------------
    | STATE
    |--------------------------------------------------------------------------
    */

    const orders =
      ref<Order[]>([])

    const loading =
      ref(false)

    /*
    |--------------------------------------------------------------------------
    | GET ORDERS
    |--------------------------------------------------------------------------
    */

    const getOrders =
      async () => {

      try {

        loading.value = true

        const response =
          await api.get('/orders')

        orders.value =
          response.data.orders

      } catch (error) {

        console.log(error)

      } finally {

        loading.value = false
      }
    }

    /*
    |--------------------------------------------------------------------------
    | RETURN
    |--------------------------------------------------------------------------
    */

    return {

      orders,

      loading,

      getOrders
    }
  }
)