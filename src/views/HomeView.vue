<template>
  <div class="font-raleway">

    <!-- ===================================================== -->
    <!-- HERO SECTION -->
    <!-- Section utama/banner awal -->
    <!-- ===================================================== -->
    <section
      class="relative h-[60vh] md:h-[70vh] flex items-center"
    >

      <!-- BACKGROUND IMAGE -->
      <img
        src="https://images.unsplash.com/photo-1611652022419-a9419f74343d"
        class="absolute inset-0 w-full h-full object-cover"
        alt="Hero Background"
      />

      <!-- DARK OVERLAY -->
      <div class="absolute inset-0 bg-black/40"></div>

      <!-- TEXT CONTENT -->
      <div class="relative max-w-7xl mx-auto px-8 md:px-12 text-light">
        <h1 class="font-playfair text-4xl md:text-6xl leading-tight max-w-lg">
          Discover <br />
          Your Sparkle
        </h1>
      </div>

    </section>


    <!-- ===================================================== -->
    <!-- CATEGORY STRIP -->
    <!-- Running text / marquee -->
    <!-- ===================================================== -->
    <div class="bg-primary text-light overflow-hidden">

      <div class="whitespace-nowrap animate-marquee flex gap-12 py-3 text-xs md:text-sm">

        <span>Cincin Elegan untuk Momen Spesial</span>
        <span>Kilau Berlian Asli Berkualitas Tinggi</span>
        <span>Koleksi Eksklusif The Muses</span>
        <span>Desain Minimalis & Modern</span>
        <span>Perhiasan Premium untuk Setiap Hari</span>
        <span>Hadiah Sempurna untuk Orang Tersayang</span>

        <!-- Duplicate agar animasi looping lebih smooth -->
        <span>Cincin Elegan untuk Momen Spesial</span>
        <span>Kilau Berlian Asli Berkualitas Tinggi</span>
        <span>Koleksi Eksklusif The Muses</span>
        <span>Desain Minimalis & Modern</span>
        <span>Perhiasan Premium untuk Setiap Hari</span>
        <span>Hadiah Sempurna untuk Orang Tersayang</span>

      </div>

    </div>


    <!-- ===================================================== -->
    <!-- SPECIAL RING SECTION -->
    <!-- Section promosi cincin -->
    <!-- ===================================================== -->
    <section class="bg-primary-100 py-20">

      <div class="max-w-7xl mx-auto px-8 md:px-12 grid md:grid-cols-2 gap-10 items-center">

        <!-- LEFT CONTENT -->
        <div class="max-w-lg flex flex-col gap-10 md:gap-5">

          <h2 class="font-playfair text-3xl md:text-4xl text-primary leading-snug">
            Cincin Spesial & Hari Spesial Anda
          </h2>

          <p class="text-sm md:text-base text-gray-600 leading-relaxed">
            Rayakan setiap momen berharga dengan kilau yang tak terlupakan.
            Koleksi cincin kami dirancang dengan detail sempurna, memadukan
            keanggunan, kecantikan, dan makna dalam setiap desain.
          </p>

          <!-- BUTTON -->
          <router-link
            to="/katalog"
            class="w-fit bg-primary text-light px-4 py-2 rounded-full text-sm hover:opacity-90 transition"
          >
            Lihat Selengkapnya →
          </router-link>

        </div>


        <!-- RIGHT IMAGES -->
        <div class="grid grid-cols-2 gap-5">

          <!-- IMAGE BESAR -->
          <img
            class="rounded-2xl object-cover h-64 w-full col-span-2"
            src="https://images.unsplash.com/photo-1616837874254-8d5aaa63e273?q=80&w=556&auto=format&fit=crop"
            alt="Cincin perhiasan elegan"
          />

          <!-- IMAGE KECIL 1 -->
          <img
            class="rounded-2xl object-cover h-44 w-full"
            src="https://plus.unsplash.com/premium_photo-1681276169450-4504a2442173?q=80&w=387&auto=format&fit=crop"
            alt="Cincin perhiasan elegan"
          />

          <!-- IMAGE KECIL 2 -->
          <img
            class="rounded-2xl object-cover h-44 w-full"
            src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=435&auto=format&fit=crop"
            alt="Cincin perhiasan elegan"
          />

        </div>

      </div>

    </section>


    <!-- ===================================================== -->
    <!-- SECTION TITLE -->
    <!-- Judul sebelum carousel/product -->
    <!-- ===================================================== -->
    <div class="bg-primary text-light text-center py-4 font-playfair text-lg">
      Explore Your Dream Collection
    </div>


    <!-- ===================================================== -->
    <!-- CTA SECTION -->
    <!-- Call To Action -->
    <!-- ===================================================== -->
    <section class="flex flex-col items-center justify-center text-center py-28 px-1">

      <div class="max-w-2xl space-y-12">

        <!-- TITLE -->
        <h2 class="font-playfair text-3xl md:text-5xl text-primary leading-snug py-1">
          Find a Collection That Captivates Your Heart
        </h2>

        <!-- DESCRIPTION -->
        <p class="text-gray-600 text-sm md:text-base leading-relaxed py-8">
          Explore our complete catalog and discover enchanting designs made to complement every special moment.
        </p>

        <!-- BUTTON -->
        <router-link
          to="/katalog"
          class="mx-auto border border-primary text-primary px-6 py-2 rounded-full hover:bg-primary hover:text-light transition"
        >
          See Catalog →
        </router-link>

      </div>

    </section>

  </div>
</template>


<style scoped>
/* ===================================================== */
/* MARQUEE ANIMATION */
/* Animasi running text */
/* ===================================================== */

@keyframes marquee {
  0% {
    transform: translateX(0%);
  }

  100% {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  animation: marquee 20s linear infinite;
}
</style>