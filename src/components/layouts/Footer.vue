<!-- components/home/FooterSection.vue -->
<!-- Footer: background navy gelap, logo, link navigasi, ikon sosmed, copyright -->

<template>
  <footer class="bg-primary text-white pt-14 pb-6 px-6 font-raleway">

    <!-- Konten utama footer: logo + navigasi + sosmed -->
    <div class="flex flex-col items-center text-center gap-6">

      <!-- Logo The Muses -->
      <div class="flex items-center gap-2">
        <!-- Ikon mahkota sederhana (SVG inline) -->
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 24L8 10L16 18L24 10L28 24H4Z" stroke="white" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
          <circle cx="16" cy="18" r="2" fill="white"/>
          <circle cx="8" cy="10" r="2" fill="white"/>
          <circle cx="24" cy="10" r="2" fill="white"/>
        </svg>
        <span class="font-playfair text-xl tracking-wide">The Muses</span>
      </div>

      <!-- Link navigasi footer -->
      <nav class="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-300">
        <a href="#" class="hover:text-white transition">Homepage</a>
        <a href="#" class="hover:text-white transition">Catalog</a>
        <a href="#" class="hover:text-white transition">About Us</a>
        <a href="#" class="hover:text-white transition">Contact Us</a>
        <a href="#" class="hover:text-white transition">Cart</a>
      </nav>

      <!-- Ikon sosial media -->
      <div class="flex items-center gap-5 text-gray-300">
        <!-- Facebook -->
        <a href="#" class="hover:text-white transition" aria-label="Facebook">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
          </svg>
        </a>
        <!-- Instagram -->
        <a href="#" class="hover:text-white transition" aria-label="Instagram">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
          </svg>
        </a>

        <!-- Email -->
        <a href="#" class="hover:text-white transition" aria-label="Email">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </a>

      </div>

    </div>

    <!-- Garis pemisah -->
    <div class="border-t border-white/10 mt-10 pt-5 text-center">
      <p class="text-xs text-gray-400 font-raleway">
        © 2025 The Muses. All Rights Reserved.
      </p>
    </div>

  </footer>
</template>