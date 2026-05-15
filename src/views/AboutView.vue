<template>
  <!-- Container utama: Menggunakan items-center untuk memastikan semua elemen di sumbu tengah -->
  <div class="min-h-screen bg-light text-primary font-raleway overflow-x-hidden flex flex-col items-center">

    <!-- ================= HERO SECTION ================= -->
    <!-- Menambahkan mx-auto agar kontainer section berada di tengah layar -->
    <section class="w-full max-w-4xl px-8 md:px-12 py-32 flex flex-col items-center text-center">

      <!-- Label kecil -->
      <p class="text-xs uppercase tracking-[0.6em] text-secondary mb-8 opacity-80">
        Atelier Memoir
      </p>

      <!-- Judul utama -->
      <h1 class="font-playfair text-6xl md:text-8xl italic mb-10 leading-tight">
        Pure Essence.
      </h1>

      <!-- Garis dekorasi -->
      <div class="w-px h-20 bg-primary/10 mb-10"></div>

      <!-- Deskripsi: Dipastikan text-center agar sejajar dengan judul -->
      <p class="max-w-xl text-sm md:text-base leading-loose text-gray-500 font-light text-center">
        The Muses bukan sekadar tentang perhiasan,
        melainkan tentang kurasi momen untuk mereka
        yang menghargai ketenangan dalam kemewahan.
      </p>
    </section>

    <!-- ================= ABOUT SECTION ================= -->
    <section class="w-full max-w-5xl px-8 md:px-12 py-28 mx-auto">

      <!-- Grid layout -->
      <div class="grid md:grid-cols-2 gap-20 items-center">

        <!-- Gambar -->
        <div class="overflow-hidden rounded-sm shadow-sm group">
          <img
            src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1920"
            alt="Jewelry"
            class="w-full h-[500px] object-cover grayscale group-hover:grayscale-0 transition duration-1000 ease-in-out"
          />
        </div>

        <!-- Konten teks -->
        <div class="space-y-8 flex flex-col items-center md:items-start text-center md:text-left">

          <!-- Judul -->
          <div class="space-y-4 w-full">
            <h2 class="font-playfair text-4xl md:text-5xl italic leading-tight">
              Hand-Polished Mastery.
            </h2>

            <!-- Garis kecil -->
            <div class="w-16 h-px bg-accent mx-auto md:mx-0"></div>
          </div>

          <!-- Deskripsi -->
          <p class="text-sm md:text-base text-gray-500 leading-loose font-light">
            Setiap potongan logam mulia dikerjakan secara manual
            oleh pengrajin ahli kami untuk menghadirkan detail,
            presisi, dan keindahan yang abadi.
          </p>

          <!-- Button -->
          <button class="flex items-center gap-6 group cursor-pointer pt-4">
            <span class="text-xs uppercase tracking-[0.4em] font-bold transition-colors group-hover:text-accent">
              The Process
            </span>
            <div class="w-12 h-px bg-primary transition-all duration-500 group-hover:w-20 group-hover:bg-accent"></div>
          </button>
        </div>
      </div>
    </section>

    <!-- ================= VALUES SECTION ================= -->
    <section class="w-full max-w-5xl px-8 md:px-12 py-32 border-t border-gray-100/50 mx-auto">

      <!-- Grid values -->
      <div class="grid md:grid-cols-3 gap-16 text-center">

        <!-- Item 1 -->
        <div class="space-y-6 group flex flex-col items-center">
          <span class="block font-playfair text-3xl italic text-secondary/40 transition-colors group-hover:text-accent">
            01
          </span>

          <h3 class="font-playfair text-xl uppercase tracking-widest font-semibold">
            Craftsmanship
          </h3>

          <p class="text-sm text-gray-400 leading-loose font-light">
            Ketelitian dalam setiap detail memastikan kualitas
            terbaik di setiap karya.
          </p>
        </div>

        <!-- Item 2 -->
        <div class="space-y-6 group flex flex-col items-center">
          <span class="block font-playfair text-3xl italic text-secondary/40 transition-colors group-hover:text-accent">
            02
          </span>

          <h3 class="font-playfair text-xl uppercase tracking-widest font-semibold">
            Timelessness
          </h3>

          <p class="text-sm text-gray-400 leading-loose font-light">
            Desain abadi dan material premium menjadikan setiap
            perhiasan sebuah warisan.
          </p>
        </div>

        <!-- Item 3 -->
        <div class="space-y-6 group flex flex-col items-center">
          <span class="block font-playfair text-3xl italic text-secondary/40 transition-colors group-hover:text-accent">
            03
          </span>

          <h3 class="font-playfair text-xl uppercase tracking-widest font-semibold">
            Integrity
          </h3>

          <p class="text-sm text-gray-400 leading-loose font-light">
            Kami menjaga kualitas bahan dan proses untuk menjaga
            kepercayaan setiap pelanggan.
          </p>
        </div>

      </div>
    </section>

    <!-- Footer Space -->
    <div class="pb-20"></div>

  </div>
</template>