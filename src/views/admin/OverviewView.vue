<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  DollarSign, 
  ShoppingBag, 
  Mail, 
  Layers,
  EyeOff
} from 'lucide-vue-next'
import { productsStore } from '../../store/products.js'
import { inquiriesStore } from '../../store/inquiries.js'
import { ordersStore } from '../../store/orders.js'

const router = useRouter()

// Statistics computing
const statistics = computed(() => {
  const productsCount = productsStore.list.length
  const totalMessages = inquiriesStore.list.length
  const totalOrders = ordersStore.list.length
  const totalRevenue = ordersStore.list.reduce((acc, order) => acc + order.total, 0)
  
  return {
    revenue: totalRevenue,
    products: productsCount,
    messages: totalMessages,
    orders: totalOrders
  }
})

// Modal & Form States for Quick View
const activeMessage = ref(null)

const viewMessage = (item) => {
  activeMessage.value = item
  inquiriesStore.setStatusRead(item.id)
}
</script>

<template>
  <div class="space-y-8 font-sans pb-12">
    <!-- Header Admin Panel -->
    <div class="border-b border-neutral-200 pb-4">
      <h1 class="text-xl font-black text-black uppercase tracking-widest font-display">YR CONSOLE OVERVIEW</h1>
      <p class="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Status ringkas katalog produk, penjualan terbaru, & pesan masuk.</p>
    </div>

    <!-- Stats Summary -->
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-4">
      <div class="border border-neutral-200 bg-white p-6 flex items-center justify-between hover:border-black transition-all">
        <div class="space-y-2">
          <p class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">GROSS REVENUE</p>
          <p class="text-xl font-bold text-black font-mono">Rp {{ statistics.revenue.toLocaleString('id-ID') }}</p>
        </div>
        <div class="h-10 w-10 border border-black flex items-center justify-center text-black shrink-0">
          <DollarSign class="h-5 w-5" />
        </div>
      </div>

      <div class="border border-neutral-200 bg-white p-6 flex items-center justify-between hover:border-black transition-all">
        <div class="space-y-2">
          <p class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">PRODUCT CATALOG</p>
          <p class="text-xl font-bold text-black font-mono">{{ statistics.products }} ITEMS</p>
        </div>
        <div class="h-10 w-10 border border-black flex items-center justify-center text-black shrink-0">
          <ShoppingBag class="h-5 w-5" />
        </div>
      </div>

      <div class="border border-neutral-200 bg-white p-6 flex items-center justify-between hover:border-black transition-all">
        <div class="space-y-2">
          <p class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">PESAN MASUK</p>
          <p class="text-xl font-bold text-black font-mono">{{ statistics.messages }} MESSAGES</p>
        </div>
        <div class="h-10 w-10 border border-black flex items-center justify-center text-black shrink-0">
          <Mail class="h-5 w-5" />
        </div>
      </div>

      <div class="border border-neutral-200 bg-white p-6 flex items-center justify-between hover:border-black transition-all">
        <div class="space-y-2">
          <p class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">ORDERS LOG</p>
          <p class="text-xl font-bold text-black font-mono">{{ statistics.orders }} ORDERS</p>
        </div>
        <div class="h-10 w-10 border border-black flex items-center justify-center text-black shrink-0">
          <Layers class="h-5 w-5" />
        </div>
      </div>
    </div>

    <!-- Split Layout (Product Mini list vs Recent Messages) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Mini Catalog -->
      <div class="lg:col-span-5 bg-white border border-neutral-200 p-6 space-y-6">
        <div class="flex items-center justify-between border-b border-neutral-100 pb-3">
          <div>
            <h2 class="text-xs font-black text-black font-display uppercase tracking-widest">KATALOG PRODUK</h2>
            <p class="text-[10px] text-neutral-400 uppercase tracking-widest">Daftar item katalog penjualan.</p>
          </div>
          <router-link to="/admin/products" class="text-[9px] font-black text-black hover:underline uppercase tracking-widest">Atur</router-link>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-[11px] text-neutral-600 font-medium">
            <thead>
              <tr class="text-neutral-400 border-b border-neutral-200 font-black uppercase tracking-widest text-[9px] pb-3">
                <th class="pb-3">NAMA</th>
                <th class="pb-3 text-right">HARGA</th>
                <th class="pb-3 text-center">KATEGORI</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-neutral-100 uppercase tracking-wider text-[10px]">
              <tr v-for="prod in productsStore.list.slice(0, 5)" :key="prod.id" class="hover:bg-neutral-50/50">
                <td class="py-3 font-bold text-black max-w-[120px] truncate">{{ prod.name }}</td>
                <td class="py-3 text-right font-mono font-bold">Rp {{ prod.price.toLocaleString('id-ID') }}</td>
                <td class="py-3 text-center text-neutral-400">{{ prod.category }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Recent Messages -->
      <div class="lg:col-span-7 bg-white border border-neutral-200 p-6 space-y-6">
        <div class="flex items-center justify-between border-b border-neutral-100 pb-3">
          <div>
            <h2 class="text-xs font-black text-black font-display uppercase tracking-widest">PESAN TERBARU</h2>
            <p class="text-[10px] text-neutral-400 uppercase tracking-widest">Kotak pesan masuk dari form kontak.</p>
          </div>
          <router-link to="/admin/inquiries" class="text-[9px] font-black text-black hover:underline uppercase tracking-widest">Selengkapnya</router-link>
        </div>
        <div class="space-y-4">
          <div 
            v-for="msg in inquiriesStore.list.slice(0, 3)" 
            :key="msg.id"
            class="border border-neutral-200 p-4 flex items-center justify-between bg-neutral-50"
          >
            <div class="space-y-1">
              <div class="flex items-center space-x-2">
                <p class="text-xs font-black text-black uppercase tracking-wider">{{ msg.name }}</p>
                <span 
                  v-if="msg.status === 'Pending'" 
                  class="h-1.5 w-1.5 rounded-full bg-black"
                ></span>
              </div>
              <p class="text-[10px] text-neutral-400 uppercase tracking-widest">{{ msg.subject }} - {{ msg.date }}</p>
            </div>
            <button 
              @click="viewMessage(msg)"
              class="border border-black px-2.5 py-1 text-[9px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all bg-white font-sans"
            >
              LIHAT
            </button>
          </div>
          <p v-if="inquiriesStore.list.length === 0" class="text-xs text-neutral-400 text-center py-6 uppercase tracking-widest">BELUM ADA PESAN MASUK.</p>
        </div>
      </div>
    </div>

    <!-- Message Detail Modal Dialog -->
    <div 
      v-if="activeMessage" 
      class="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div class="flex min-h-screen items-center justify-center px-4 py-8 text-center sm:block sm:p-0">
        <div @click="activeMessage = null" class="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"></div>
        <span class="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">&#8203;</span>

        <div class="inline-block transform overflow-hidden rounded-none border border-black bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle animate-fade-in-up">
          <div class="p-6">
            <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h3 class="text-xs font-black text-black uppercase tracking-widest font-display">DETAIL PESAN MASUK</h3>
              <button @click="activeMessage = null" class="text-neutral-400 hover:text-black">
                <EyeOff class="h-4.5 w-4.5" />
              </button>
            </div>

            <div class="mt-4 space-y-4 text-xs uppercase tracking-wider">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <p class="text-[9px] font-black text-neutral-400 uppercase">NAMA PENGIRIM</p>
                  <p class="font-bold text-black mt-0.5">{{ activeMessage.name }}</p>
                </div>
                <div>
                  <p class="text-[9px] font-black text-neutral-400 uppercase">ALAMAT EMAIL</p>
                  <p class="font-bold text-black mt-0.5 font-mono select-all">{{ activeMessage.email }}</p>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4 border-t border-neutral-100 pt-3">
                <div>
                  <p class="text-[9px] font-black text-neutral-400 uppercase">TOPIK</p>
                  <p class="font-bold text-black mt-0.5">{{ activeMessage.subject }}</p>
                </div>
                <div>
                  <p class="text-[9px] font-black text-neutral-400 uppercase">TANGGAL MASUK</p>
                  <p class="font-bold text-black mt-0.5 font-mono">{{ activeMessage.date }}</p>
                </div>
              </div>

              <div class="border-t border-neutral-100 pt-3">
                <p class="text-[9px] font-black text-neutral-400 uppercase">ISI PESAN</p>
                <div class="mt-2 bg-neutral-50 border border-neutral-200 p-4 leading-relaxed text-black normal-case font-medium select-text whitespace-pre-wrap max-h-48 overflow-y-auto">
                  {{ activeMessage.message }}
                </div>
              </div>
            </div>

            <div class="mt-6 flex justify-end">
              <button 
                @click="activeMessage = null" 
                class="adidas-btn-black px-6 py-2"
              >
                TUTUP DETAIL
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
