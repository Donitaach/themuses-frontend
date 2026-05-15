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
import DeliveryMethod from '@/components/checkout/DeliveryMethod.vue'
import OrderSummary from '@/components/checkout/OrderSummary.vue'

/*
|--------------------------------------------------------------------------
| STORES
|--------------------------------------------------------------------------
*/
import { useCheckoutStore } from '@/stores/checkout'
import { useCartStore } from '@/stores/cartStore'

const checkoutStore = useCheckoutStore()
const cartStore = useCartStore()

/*
|--------------------------------------------------------------------------
| FORM TYPE
|--------------------------------------------------------------------------
*/
interface CheckoutForm {
  first_name: string
  last_name: string
  phone: string
  email: string
  delivery_method: 'store' | 'delivery'
  city: string
  address: string
  notes: string
}

/*
|--------------------------------------------------------------------------
| FORM STATE
|--------------------------------------------------------------------------
*/
const form = reactive<CheckoutForm>({
  first_name: '',
  last_name: '',
  phone: '',
  email: '',
  delivery_method: 'delivery',
  city: '',
  address: '',
  notes: ''
})

/*
|--------------------------------------------------------------------------
| SHIPPING COST
|--------------------------------------------------------------------------
*/
const shippingCost = computed(() => {
  if (form.delivery_method === 'store') {
    return 0
  }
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
| VALIDASI CHECKOUT
|--------------------------------------------------------------------------
*/
const isCheckoutValid = computed(() => {
  return true
})

/*
|--------------------------------------------------------------------------
| SUBMIT CHECKOUT
|--------------------------------------------------------------------------
*/
const submitCheckout = async () => {
  console.log('SUBMIT CHECKOUT CLICKED')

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

  console.log('CHECKOUT PAYLOAD', payload)
  await checkoutStore.checkout(payload)
}

</script>

<template>
  <div class="min-h-screen bg-accent/20 px-6 lg:px-20 py-10 font-raleway">
    
    <!-- HEADER -->
    <div class="mb-12">
      <h1 class="text-5xl font-playfair text-primary">Checkout</h1>
      <p class="mt-3 text-secondary">Complete your order details</p>
    </div>

    <!-- MAIN GRID -->
    <div class="grid lg:grid-cols-[1fr_420px] gap-10 items-start">

      <!-- LEFT SIDE (Forms) -->
      <div class="space-y-8">
        <!-- CONTACT -->
        <section class="bg-white rounded-3xl p-8 border border-secondary/10 shadow-sm">
          <h2 class="text-2xl font-playfair text-primary mb-6">Contact Information</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <CheckoutInput label="First Name" placeholder="John" v-model="form.first_name" />
            <CheckoutInput label="Last Name" placeholder="Doe" v-model="form.last_name" />
            <CheckoutInput label="Phone" placeholder="+62" v-model="form.phone" />
            <CheckoutInput label="Email" type="email" placeholder="john@example.com" v-model="form.email" />
          </div>
        </section>

        <!-- DELIVERY -->
        <section class="bg-white rounded-3xl p-8 border border-secondary/10 shadow-sm">
          <h2 class="text-2xl font-playfair text-primary mb-6">Delivery Method</h2>
          <DeliveryMethod v-model="form.delivery_method" />
          <div v-if="form.delivery_method === 'delivery'" class="grid md:grid-cols-2 gap-6 mt-6">
            <CheckoutInput label="City" placeholder="Jakarta" v-model="form.city" />
            <CheckoutInput label="Address" placeholder="Full Address" v-model="form.address" />
          </div>
        </section>
      </div>

      <!-- RIGHT SIDE (Sticky Sidebar) -->
      <!-- Kita satukan OrderSummary dan Button dalam satu div sticky -->
      <aside class="sticky top-10 space-y-5">
        
        <!-- CARD CONTAINER UNTUK SUMMARY & TOMBOL -->
        <div class="bg-white rounded-3xl p-2 border border-secondary/10 shadow-xl shadow-primary/5">
          
          <!-- ORDER SUMMARY COMPONENT -->
          <OrderSummary
            :items="cartStore.selectedItems"
            :subtotal="cartStore.subtotalSelected"
            :shipping="shippingCost"
            :total="grandTotal"
          />

          <!-- PAYMENT BUTTON (Inside the same sticky container) -->
          <div class="p-6 pt-0">
            <button
              @click="submitCheckout"
              :disabled="checkoutStore.loading"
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
                disabled:opacity-50
                shadow-lg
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