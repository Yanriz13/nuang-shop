<script setup>
import { Mail, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-vue-next'
import { ref } from 'vue'

const email = ref('')
const isSubscribed = ref(false)

const subscribeNewsletter = () => {
  if (email.value.trim() !== '') {
    isSubscribed.value = true
    email.value = ''
    setTimeout(() => {
      isSubscribed.value = false
    }, 4000)
  }
}
</script>

<template>
  <footer class="bg-black text-neutral-400 font-sans border-t border-neutral-800">
    <!-- Highlight newsletter panel like adidas -->
    <div class="bg-neutral-900 border-b border-neutral-800 py-10">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 class="text-lg font-black tracking-widest text-white uppercase font-display">BERGABUNGLAH DENGAN KAMI & DAPATKAN DISKON 15%</h3>
          <p class="text-xs text-neutral-400 mt-1 uppercase tracking-wide">Daftar sekarang untuk mendapatkan update produk terbaru dan penawaran khusus.</p>
        </div>
        <form @submit.prevent="subscribeNewsletter" class="flex w-full md:w-auto max-w-md">
          <input 
            type="email" 
            v-model="email"
            required 
            placeholder="ALAMAT EMAIL ANDA" 
            class="w-full md:w-64 rounded-none border border-neutral-700 bg-black px-4 py-3 text-xs text-white placeholder-neutral-500 focus:border-white focus:outline-none uppercase tracking-wider"
          />
          <button 
            type="submit" 
            class="flex items-center justify-center bg-white px-5 text-black hover:bg-neutral-200 transition-colors rounded-none"
          >
            <ArrowRight class="h-4 w-4" />
          </button>
        </form>
      </div>
      <div v-if="isSubscribed" class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-2">
        <span class="text-xs text-green-400 font-black uppercase tracking-wider">Terima kasih! Kode kupon diskon 15% telah dikirim ke email Anda.</span>
      </div>
    </div>

    <!-- Main Footer Grid -->
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 xl:gap-12">
        <!-- Logo Column -->
        <div class="col-span-2 md:col-span-1 space-y-4">
          <router-link to="/" class="flex items-center space-x-3 group py-1">
            <div class="h-10 w-10 overflow-hidden bg-black flex items-center justify-center border border-[#d4af37] shadow-[0_0_10px_rgba(212,175,55,0.2)] relative">
              <img src="/logo.png" class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" alt="YR Logo" />
            </div>
            <div class="flex flex-col">
              <span class="font-display text-lg font-black tracking-widest text-white uppercase leading-none">
                YR
              </span>
              <span class="text-[7px] text-neutral-500 font-bold uppercase tracking-widest leading-none mt-1">
                STYLE. COMFORT. IDENTITY.
              </span>
            </div>
          </router-link>
          <p class="text-xs text-neutral-400 leading-relaxed uppercase tracking-wider">
            Premium Minimalist Sportswear engineered with certified organic yarns and ergonomic details.
          </p>
          <div class="flex space-x-4 pt-2">
            <a href="#" class="text-neutral-500 hover:text-white transition-colors">
              <Instagram class="h-4.5 w-4.5" />
            </a>
            <a href="#" class="text-neutral-500 hover:text-white transition-colors">
              <Twitter class="h-4.5 w-4.5" />
            </a>
            <a href="#" class="text-neutral-500 hover:text-white transition-colors">
              <Facebook class="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <!-- Links columns -->
        <div>
          <h4 class="text-xs font-black uppercase tracking-widest text-white font-display mb-4">BELANJA</h4>
          <ul class="space-y-2 text-xs uppercase tracking-wider">
            <li><router-link to="/products?category=Men" class="hover:text-white transition-colors hover:underline">Pria (Men)</router-link></li>
            <li><router-link to="/products?category=Women" class="hover:text-white transition-colors hover:underline">Wanita (Women)</router-link></li>
            <li><router-link to="/products?category=Accessories" class="hover:text-white transition-colors hover:underline">Aksesoris</router-link></li>
            <li><router-link to="/products" class="hover:text-white transition-colors hover:underline text-red-500 font-bold">Promo Spesial</router-link></li>
          </ul>
        </div>

        <div>
          <h4 class="text-xs font-black uppercase tracking-widest text-white font-display mb-4">DUKUNGAN</h4>
          <ul class="space-y-2 text-xs uppercase tracking-wider">
            <li><router-link to="/contact" class="hover:text-white transition-colors hover:underline">Hubungi Kami</router-link></li>
            <li><a href="#" class="hover:text-white transition-colors hover:underline">Status Pesanan</a></li>
            <li><a href="#" class="hover:text-white transition-colors hover:underline">Pengiriman & Antaran</a></li>
            <li><a href="#" class="hover:text-white transition-colors hover:underline">Panduan Ukuran</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-xs font-black uppercase tracking-widest text-white font-display mb-4">PERUSAHAAN</h4>
          <ul class="space-y-2 text-xs uppercase tracking-wider">
            <li><router-link to="/team" class="hover:text-white transition-colors hover:underline">Tim Kreatif</router-link></li>
            <li><router-link to="/blog" class="hover:text-white transition-colors hover:underline">Aura Editorial</router-link></li>
            <li><a href="#" class="hover:text-white transition-colors hover:underline">Keberlanjutan</a></li>
            <li><a href="#" class="hover:text-white transition-colors hover:underline">Karir</a></li>
          </ul>
        </div>
      </div>

      <!-- Footer bottom bar -->
      <div class="mt-12 border-t border-neutral-900 pt-8 flex flex-col md:flex-row md:items-center md:justify-between text-[10px] text-neutral-500 uppercase tracking-widest">
        <p>&copy; 2026 YR STYLE. HAK CIPTA DILINDUNGI UNDANG-UNDANG.</p>
        <div class="mt-4 flex space-x-6 md:mt-0">
          <a href="#" class="hover:text-neutral-400 hover:underline">Kebijakan Privasi</a>
          <a href="#" class="hover:text-neutral-400 hover:underline">Syarat & Ketentuan</a>
        </div>
      </div>
    </div>
  </footer>
</template>
