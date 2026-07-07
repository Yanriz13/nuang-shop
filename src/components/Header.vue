<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  Menu, 
  X, 
  ShoppingBag, 
  Trash2, 
  ArrowRight,
  Search,
  LayoutDashboard,
  Heart
} from 'lucide-vue-next'
import { cart, cartCount, cartTotal, removeFromCart, clearCart } from '../store/cart.js'
import { alertStore } from '../store/alert.js'
import { ordersStore } from '../store/orders.js'

const router = useRouter()
const route = useRoute()

const isMenuOpen = ref(false)
const isCartOpen = ref(false)

const navLinks = [
  { name: 'MEN', path: '/products?category=Men' },
  { name: 'WOMEN', path: '/products?category=Women' },
  { name: 'ACCESSORIES', path: '/products?category=Accessories' },
  { name: 'BLOG', path: '/blog' },
  { name: 'CONTACT', path: '/contact' },
  { name: 'PESANAN SAYA', path: '/orders' }
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  if (isMenuOpen.value) isCartOpen.value = false
}

const toggleCart = () => {
  isCartOpen.value = !isCartOpen.value
  if (isCartOpen.value) isMenuOpen.value = false
}

const handleRemoveFromCart = (item) => {
  removeFromCart(item.cartItemId)
  alertStore.show('DIHAPUS', `${item.name} berhasil dihapus dari keranjang!`, 'delete')
}

const checkout = () => {
  if (cart.items.length === 0) return
  
  ordersStore.addOrder('Yanuar Rizki', 'yanuar@example.com', cart.items, cartTotal.value)
  clearCart()
  
  isCartOpen.value = false
  alertStore.show('PEMBAYARAN BERHASIL', 'Terima kasih! Pesanan Anda telah diterima dan sedang diproses.', 'success')
  router.push('/orders')
}
</script>

<template>
  <header class="w-full bg-white z-40 sticky top-0 border-b border-neutral-200">
    <!-- Top Announcement Promo Bar (Classic Adidas style) -->
    <div class="w-full bg-black text-white text-[11px] font-bold py-2.5 text-center uppercase tracking-widest font-display select-none px-4">
      🚀 GRATIS ONGKIR DENGAN MINIMAL BELANJA RP 750.000 & PENGEMBALIAN MUDAH 30 HARI
    </div>

    <!-- Main Navigation Bar -->
    <div class="mx-auto max-w-7xl flex items-center justify-between px-4 h-16 sm:px-6 lg:px-8">
      <!-- Left Logo: Elegant YR Monogram -->
      <router-link to="/" class="flex items-center space-x-3 group py-2">
        <div class="h-10 w-10 overflow-hidden bg-black flex items-center justify-center border border-[#d4af37] shadow-[0_0_10px_rgba(212,175,55,0.2)] relative">
          <img src="/logo.png" class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" alt="YR Logo" />
        </div>
        <div class="flex flex-col">
          <span class="font-display text-lg font-black tracking-widest text-black uppercase leading-none">
            YR
          </span>
          <span class="text-[7px] text-neutral-400 font-bold uppercase tracking-widest leading-none mt-1">
            STYLE. COMFORT. IDENTITY.
          </span>
        </div>
      </router-link>

      <!-- Center Navigation Links (Adidas Desktop Nav) -->
      <nav class="hidden lg:flex items-center space-x-8 h-full">
        <router-link 
          v-for="link in navLinks" 
          :key="link.path"
          :to="link.path"
          class="text-xs font-bold tracking-widest text-black hover:bg-black hover:text-white px-3 py-2 transition-all h-full flex items-center border-b-2 border-transparent hover:border-black"
          :class="route.fullPath === link.path ? 'border-black font-extrabold' : ''"
        >
          {{ link.name }}
        </router-link>
      </nav>

      <!-- Right Action Items -->
      <div class="flex items-center space-x-4">
        <!-- Dashboard Button -->
        <router-link 
          to="/admin" 
          class="hidden sm:inline-flex items-center space-x-1 text-[11px] font-bold tracking-widest text-black hover:underline uppercase"
        >
          <LayoutDashboard class="h-4 w-4" />
          <span>Console</span>
        </router-link>

        <!-- Cart Icon -->
        <button 
          @click="toggleCart"
          class="relative p-2 text-black hover:bg-neutral-100 transition-colors"
          aria-label="Shopping Cart"
        >
          <ShoppingBag class="h-5.5 w-5.5 stroke-[1.5]" />
          <span 
            v-if="cartCount > 0"
            class="absolute -top-0.5 -right-0.5 flex h-4.5 w-4.5 items-center justify-center bg-black text-[9px] font-bold text-white border border-white"
          >
            {{ cartCount }}
          </span>
        </button>

        <!-- Hamburger Icon for Mobile -->
        <button 
          @click="toggleMenu"
          class="p-2 text-black hover:bg-neutral-100 lg:hidden transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          <Menu v-if="!isMenuOpen" class="h-6 w-6 stroke-[1.5]" />
          <X v-else class="h-6 w-6 stroke-[1.5]" />
        </button>
      </div>
    </div>

    <!-- Mobile Drawer (Clean Adidas Slide-out style) -->
    <div 
      v-if="isMenuOpen"
      class="border-t border-neutral-200 bg-white lg:hidden animate-fade-in-up"
    >
      <div class="flex flex-col divide-y divide-neutral-100">
        <router-link 
          v-for="link in navLinks" 
          :key="link.path"
          :to="link.path"
          @click="isMenuOpen = false"
          class="px-6 py-4 text-sm font-bold tracking-widest text-black hover:bg-neutral-50 transition-colors flex items-center justify-between"
        >
          <span>{{ link.name }}</span>
          <ArrowRight class="h-4 w-4 text-neutral-400" />
        </router-link>

        <router-link 
          to="/admin"
          @click="isMenuOpen = false"
          class="px-6 py-4 text-sm font-bold tracking-widest text-black hover:bg-neutral-50 transition-colors flex items-center justify-between"
        >
          <span>CONSOLE PANEL</span>
          <LayoutDashboard class="h-4 w-4 text-neutral-400" />
        </router-link>
      </div>
    </div>

    <!-- Slide-over Cart Drawer (Adidas Stark B&W style) -->
    <div 
      v-if="isCartOpen" 
      class="fixed inset-0 z-50 overflow-hidden"
      aria-modal="true"
      role="dialog"
    >
      <div class="absolute inset-0 overflow-hidden">
        <!-- Backdrop overlay -->
        <div 
          @click="isCartOpen = false"
          class="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        ></div>

        <!-- Drawer Body -->
        <div class="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div class="pointer-events-auto w-screen max-w-md transform bg-white transition-transform duration-300 ease-out">
            <div class="flex h-full flex-col bg-white py-6">
              <!-- Drawer Header -->
              <div class="px-6 flex items-center justify-between border-b border-neutral-200 pb-4">
                <h2 class="text-sm font-black tracking-widest text-black font-display uppercase">
                  KERANJANG BELANJA ({{ cartCount }})
                </h2>
                <button 
                  @click="isCartOpen = false"
                  class="p-2 text-black hover:bg-neutral-100 transition-colors"
                >
                  <X class="h-5 w-5" />
                </button>
              </div>

              <!-- Cart Item List -->
              <div class="flex-1 px-6 py-4 overflow-y-auto">
                <div v-if="cart.items.length === 0" class="flex h-full flex-col items-center justify-center space-y-4 text-center py-20">
                  <div class="rounded-none border border-black p-5 text-black">
                    <ShoppingBag class="h-8 w-8 stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 class="text-xs font-black tracking-wider text-black uppercase">Keranjang Anda Kosong</h3>
                    <p class="mt-1.5 text-xs text-neutral-500">Temukan koleksi pakaian minimalis kami.</p>
                  </div>
                  <router-link 
                    to="/products"
                    @click="isCartOpen = false"
                    class="adidas-btn-black text-center w-full"
                  >
                    <span>MULAI BELANJA</span>
                    <ArrowRight class="h-4 w-4 ml-2" />
                  </router-link>
                </div>

                <ul v-else role="list" class="-my-6 divide-y divide-neutral-200">
                  <li v-for="item in cart.items" :key="item.cartItemId" class="flex py-6">
                    <div class="h-24 w-20 flex-shrink-0 bg-neutral-100 flex items-center justify-center overflow-hidden border border-neutral-200">
                      <img v-if="item.image" :src="item.image" class="h-full w-full object-cover" />
                      <span v-else class="text-3xl select-none">{{ item.emoji || '👕' }}</span>
                    </div>

                    <div class="ml-4 flex flex-1 flex-col">
                      <div>
                        <div class="flex justify-between text-xs font-black text-black">
                          <h3 class="uppercase tracking-wider font-display">{{ item.name }}</h3>
                          <p class="ml-4 font-mono font-bold">Rp {{ (item.price * item.quantity).toLocaleString('id-ID') }}</p>
                        </div>
                        <p class="mt-1 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{{ item.category }}</p>
                        <p class="text-[9px] font-bold text-neutral-500 uppercase tracking-widest mt-0.5">UKURAN: {{ item.selectedSize }} | WARNA: {{ item.selectedColor }}</p>
                      </div>
                      <div class="flex flex-1 items-end justify-between text-[11px] pt-4">
                        <span class="text-neutral-500 font-medium">QTY: {{ item.quantity }}</span>

                        <button 
                          @click="handleRemoveFromCart(item)"
                          class="flex items-center text-black hover:underline font-bold transition-all text-[10px] tracking-wider cursor-pointer"
                        >
                          <Trash2 class="h-3.5 w-3.5 mr-1" />
                          <span>HAPUS</span>
                        </button>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              <!-- Cart Footer Section -->
              <div v-if="cart.items.length > 0" class="border-t border-neutral-200 px-6 pt-6 bg-neutral-50">
                <div class="flex justify-between text-xs font-black text-black uppercase tracking-wider">
                  <span>Subtotal</span>
                  <span class="font-mono">Rp {{ cartTotal.toLocaleString('id-ID') }}</span>
                </div>
                <p class="mt-1 text-[10px] text-neutral-500">Harga sudah termasuk PPN. Ongkos kirim dihitung saat checkout.</p>
                <div class="mt-6">
                  <button 
                    @click="checkout"
                    class="adidas-btn-black w-full"
                  >
                    <span>BAYAR SEKARANG</span>
                    <ArrowRight class="h-4 w-4" />
                  </button>
                </div>
                <div class="mt-4 flex justify-center text-center">
                  <button 
                    @click="isCartOpen = false" 
                    class="text-[10px] font-black text-black hover:underline uppercase tracking-wider"
                  >
                    Lanjutkan Berbelanja
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
