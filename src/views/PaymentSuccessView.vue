<template>

  <div
    class="
      min-h-screen
      flex
      items-center
      justify-center
      bg-accent/20
      px-6
    "
  >

    <div
      class="
        bg-white
        rounded-3xl
        shadow-xl
        p-12
        md:p-20
        max-w-xl
        w-full
        flex
        flex-col
        items-center
        text-center
      "
    >

      <!-- ICON -->
      <div
        class="
          w-24
          h-24
          rounded-full
          bg-success/10
          flex
          items-center
          justify-center
          mb-20
        "
      >

        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-12 h-12 text-success"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 13l4 4L19 7"
          />
        </svg>

      </div>

      <!-- TITLE -->
      <h1
        class="
          text-4xl
          font-playfair
          text-primary
          mb-6
        "
      >
        Payment Successful
      </h1>

      <!-- DESCRIPTION -->
      <div
        class="
          mb-20
        "
      >

        <p
          class="
            text-secondary
            leading-relaxed
            text-lg
          "
        >
          Thank you for your purchase.
        </p>

        <p
          class="
            text-secondary
            leading-relaxed
            text-lg
          "
        >
          Your payment has been received successfully.
        </p>

      </div>

      <!-- BUTTON -->
      <router-link
        to="/"

        class="
          inline-flex
          items-center
          justify-center
          h-14
          px-12
          rounded-full
          bg-primary
          text-white
          font-semibold
          tracking-wide
          hover:opacity-90
          transition
        "
      >
        Back to Home
      </router-link>

    </div>

  </div>

</template>