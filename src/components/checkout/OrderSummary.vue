<script setup lang="ts">

/*
|--------------------------------------------------------------------------
| TYPES
|--------------------------------------------------------------------------
*/

import type { CartItem } from '@/types/cart'

/*
|--------------------------------------------------------------------------
| PROPS
|--------------------------------------------------------------------------
*/

interface Props {

  items: CartItem[]

  subtotal: number

  shipping: number

  total: number
}

defineProps<Props>()

/*
|--------------------------------------------------------------------------
| FORMAT RUPIAH
|--------------------------------------------------------------------------
*/

const formatPrice = (
  price: number
) => {

  return new Intl.NumberFormat(
    'id-ID',
    {
      style: 'currency',
      currency: 'IDR'
    }
  ).format(price)
}

</script>

<template>

  <div
    class="
      bg-white
      rounded-3xl
      p-8
      border
      border-secondary/10
      shadow-sm
      h-fit
    "
  >

    <!-- TITLE -->
    <h2
      class="
        text-2xl
        font-playfair
        text-primary
        mb-8
      "
    >
      Order Summary
    </h2>

    <!-- EMPTY -->
    <div
      v-if="items.length === 0"
      class="
        text-center
        py-10
        text-secondary
      "
    >

      No item selected

    </div>

    <!-- ITEMS -->
    <div
      v-else
      class="space-y-5"
    >

      <div
        v-for="item in items"
        :key="item.id"
        class="
          flex
          justify-between
          gap-4
          pb-5
          border-b
          border-secondary/10
        "
      >

        <!-- LEFT -->
        <div class="flex gap-4">

          <!-- IMAGE -->
          <img

            :src="
              item.product.image_url
            "

            :alt="
              item.product.name
            "

            class="
              w-20
              h-20
              object-cover
              rounded-2xl
            "
          />

          <!-- INFO -->
          <div>

            <h3
              class="
                text-primary
                font-semibold
              "
            >
              {{ item.product.name }}
            </h3>

            <p
              class="
                text-sm
                text-secondary
                mt-1
              "
            >
              Quantity:
              {{ item.quantity }}
            </p>

            <p
              class="
                text-sm
                text-secondary
              "
            >

              {{
                formatPrice(
                  item.product.price
                )
              }}

            </p>

          </div>

        </div>

        <!-- PRICE -->
        <div
          class="
            font-semibold
            text-primary
          "
        >

          {{
            formatPrice(
              item.product.price *
              item.quantity
            )
          }}

        </div>

      </div>

      <!-- TOTALS -->
      <div
        class="
          pt-6
          space-y-4
        "
      >

        <!-- SUBTOTAL -->
        <div
          class="
            flex
            justify-between
          "
        >

          <span
            class="
              text-secondary
            "
          >
            Subtotal
          </span>

          <span
            class="
              font-semibold
              text-primary
            "
          >
            {{
              formatPrice(subtotal)
            }}
          </span>

        </div>

        <!-- SHIPPING -->
        <div
          class="
            flex
            justify-between
          "
        >

          <span
            class="
              text-secondary
            "
          >
            Shipping
          </span>

          <span
            class="
              font-semibold
              text-primary
            "
          >

            {{
              shipping === 0
                ? 'Free'
                : formatPrice(
                    shipping
                  )
            }}

          </span>

        </div>

        <!-- DIVIDER -->
        <div
          class="
            border-t
            border-secondary/20
          "
        />

        <!-- TOTAL -->
        <div
          class="
            flex
            justify-between
            text-lg
            font-bold
            text-primary
          "
        >

          <span>Total</span>

          <span>
            {{
              formatPrice(total)
            }}
          </span>

        </div>

      </div>

    </div>

  </div>

</template>