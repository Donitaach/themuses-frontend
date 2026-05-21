<script setup lang="ts">
/*
|--------------------------------------------------------------------------
| VUE
|--------------------------------------------------------------------------
*/
import { reactive, computed } from 'vue'

/*
|--------------------------------------------------------------------------
| COMPONENTS
|--------------------------------------------------------------------------
*/
import CheckoutInput from '@/components/checkout/CheckoutInput.vue'
import OrderSummary from '@/components/checkout/OrderSummary.vue'

/*
|--------------------------------------------------------------------------
| STORES
|--------------------------------------------------------------------------
*/
import { useCheckoutStore } from '@/stores/checkout'
import { useCartStore } from '@/stores/cartStore'
import type { CheckoutForm } from '@/types/checkout'

const checkoutStore = useCheckoutStore()
const cartStore = useCartStore()

/*
|--------------------------------------------------------------------------
| FORM STATE (Hanya untuk metode pengiriman kurir)
|--------------------------------------------------------------------------
*/
const form = reactive({
  first_name: '',
  last_name: '',
  phone: '',
  email: '',
  delivery_method: 'delivery', // Dikunci total ke delivery
  city: '',
  address: '',
  notes: ''
})

/*
|--------------------------------------------------------------------------
| SHIPPING COST (Flat Rp 50.000)
|--------------------------------------------------------------------------
*/
const shippingCost = computed(() => {
  return 50000 
})

/*
|--------------------------------------------------------------------------
| GRAND TOTAL
|--------------------------------------------------------------------------
*/
const grandTotal = computed(() => {
  return cartStore.subtotalSelected + shippingCost.value
})

/*
|--------------------------------------------------------------------------
| VALIDASI FORM
|--------------------------------------------------------------------------
*/
const isCheckoutValid = computed(() => {
  return (
    form.first_name.trim() !== '' &&
    form.phone.trim() !== '' &&
    form.email.trim() !== '' &&
    form.city.trim() !== '' &&
    form.address.trim() !== '' &&
    cartStore.selectedItems.length > 0
  )
})

/*
|--------------------------------------------------------------------------
| SUBMIT CHECKOUT
|--------------------------------------------------------------------------
*/
const submitCheckout = async () => {
  console.log('SUBMIT CHECKOUT CLICKED')

  if (cartStore.selectedItems.length === 0) {
    alert('Keranjang belanja Anda kosong atau belum ada item yang dipilih.')
    return
  }

  const payload = {
    first_name: form.first_name,
    last_name: form.last_name,
    phone: form.phone,
    email: form.email,
    delivery_method: form.delivery_method,
    city: form.city,
    address: form.address,
    notes: form.notes,
    items: cartStore.selectedItems.map((item: any) => ({
      id: item.id,
      product_id: item.product_id,
      quantity: item.quantity
    })),
    subtotal: cartStore.subtotalSelected,
    shipping: shippingCost.value,
    total: grandTotal.value
  }

  console.log('CHECKOUT PAYLOAD READY', payload)
  await checkoutStore.checkout(payload as unknown as CheckoutForm)
}
</script>

<template>
  <div class="min-h-screen bg-accent/20 px-6 lg:px-20 py-10 font-raleway">
    
    <div class="mb-12">
      <h1 class="text-5xl font-playfair text-primary">Checkout</h1>
      <p class="mt-3 text-secondary">Complete your shipping and contact details</p>
    </div>

    <div class="grid lg:grid-cols-[1fr_420px] gap-10 items-start">

      <div class="space-y-8">
        
        <section class="bg-white rounded-3xl p-8 border border-secondary/10 shadow-sm">
          <h2 class="text-2xl font-playfair text-primary mb-6">Contact Information</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <CheckoutInput label="First Name" placeholder="John" v-model="form.first_name" />
            <CheckoutInput label="Last Name" placeholder="Doe" v-model="form.last_name" />
            <CheckoutInput label="Phone" placeholder="+62" v-model="form.phone" />
            <CheckoutInput label="Email" type="email" placeholder="john@example.com" v-model="form.email" />
          </div>
        </section>

        <section class="bg-white rounded-3xl p-8 border border-secondary/10 shadow-sm">
          <h2 class="text-2xl font-playfair text-primary mb-6">Shipping Address</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <CheckoutInput label="City" placeholder="Jakarta" v-model="form.city" />
            <CheckoutInput label="Address" placeholder="Full Address" v-model="form.address" />
          </div>
        </section>



      </div>

      <aside class="sticky top-10 space-y-5">
        <div class="bg-white rounded-3xl p-2 border border-secondary/10 shadow-xl shadow-primary/5">
          
          <OrderSummary
            :items="cartStore.selectedItems"
            :subtotal="cartStore.subtotalSelected"
            :shipping="shippingCost"
            :total="grandTotal"
          />

          <div class="p-6 pt-0">
            <button
              @click="submitCheckout"
              :disabled="checkoutStore.loading || !isCheckoutValid"
              class="
                w-full
                h-14
                rounded-full
                bg-primary
                text-white
                text-sm
                tracking-[0.2em]
                font-bold
                hover:bg-slate-800
                transition
                disabled:opacity-40
                disabled:cursor-not-allowed
                shadow-lg
                cursor-pointer
              "
            >
              {{ checkoutStore.loading ? 'Processing...' : 'Proceed to Payment' }}
            </button>
          </div>

        </div>
      </aside>

    </div>
  </div>
</template>