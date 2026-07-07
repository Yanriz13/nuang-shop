<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  ordersStore 
} from '../store/orders.js'
import { 
  productsStore 
} from '../store/products.js'
import { 
  alertStore 
} from '../store/alert.js'
import { 
  Star, 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  X, 
  Camera, 
  Video, 
  Play, 
  Check 
} from 'lucide-vue-next'

const router = useRouter()

// Tracking tabs state
const activeTab = ref('ALL') // ALL, Processing, Shipped, Delivered

// Timeline tracking open states by orderId
const openTracking = ref({})

const toggleTracking = (orderId) => {
  openTracking.value[orderId] = !openTracking.value[orderId]
}

// Filter orders
const filteredOrders = computed(() => {
  // Filter for Yanuar's customer orders
  const customerOrders = ordersStore.list.filter(o => o.email === 'yanuar@example.com' || o.customer === 'Yanuar Rizki')
  
  if (activeTab.value === 'ALL') return customerOrders
  return customerOrders.filter(o => o.status === activeTab.value)
})

// Review Modal States
const isReviewModalOpen = ref(false)
const selectedOrder = ref(null)
const selectedProduct = ref(null)

const rating = ref(5)
const comment = ref('')
const selectedImages = ref([])
const selectedVideo = ref(null)

// Mock review media assets the user can choose to attach
const mockMediaOptions = [
  { id: 'img1', type: 'image', name: 'Foto Paket', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=300' },
  { id: 'img2', type: 'image', name: 'Foto Produk 1', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300' },
  { id: 'img3', type: 'image', name: 'Foto Kualitas Kain', url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=300' },
  { id: 'vid1', type: 'video', name: 'Video Unboxing', url: 'https://assets.mixkit.co/videos/preview/mixkit-opening-a-cardboard-package-delivered-to-home-43407-large.mp4' }
]

const toggleMockMedia = (option) => {
  if (option.type === 'video') {
    if (selectedVideo.value === option.url) {
      selectedVideo.value = null
    } else {
      selectedVideo.value = option.url
    }
  } else {
    const idx = selectedImages.value.indexOf(option.url)
    if (idx > -1) {
      selectedImages.value.splice(idx, 1)
    } else {
      selectedImages.value.push(option.url)
    }
  }
}

const openReviewForm = (order, product) => {
  selectedOrder.value = order
  selectedProduct.value = product
  rating.value = 5
  comment.value = ''
  selectedImages.value = []
  selectedVideo.value = null
  isReviewModalOpen.value = true
}

const closeReviewForm = () => {
  isReviewModalOpen.value = false
  selectedOrder.value = null
  selectedProduct.value = null
}

const submitReview = () => {
  if (!comment.value.trim()) {
    alertStore.show('GAGAL', 'Silakan isi komentar ulasan Anda terlebih dahulu!', 'error')
    return
  }

  // Add review to productsStore
  const reviewObj = {
    username: 'yanuar.r',
    rating: rating.value,
    comment: comment.value,
    date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    images: [...selectedImages.value],
    video: selectedVideo.value
  }

  productsStore.addReview(selectedProduct.value.productId, reviewObj)
  
  // Mark as reviewed in ordersStore
  ordersStore.markItemAsReviewed(selectedOrder.value.id, selectedProduct.value.productId)

  alertStore.show('BERHASIL', 'Ulasan Anda telah dipublikasikan! Terima kasih atas masukannya.', 'success')
  closeReviewForm()
}

// Transition order from Shipped to Delivered
const confirmArrival = (orderId) => {
  ordersStore.confirmDelivered(orderId)
  alertStore.show('SELESAI', 'Pesanan telah dikonfirmasi selesai. Anda sekarang dapat menulis ulasan!', 'success')
}
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="border-b border-neutral-200 pb-6">
      <h1 class="text-2xl font-black text-black font-display uppercase tracking-tight">PESANAN SAYA</h1>
      <p class="mt-1 text-xs text-neutral-400 uppercase tracking-widest">Lacak status pengiriman dan berikan ulasan produk belanjaan Anda.</p>
    </div>

    <!-- Tabs Navigation -->
    <div class="mt-8 flex border-b border-neutral-200 overflow-x-auto pb-1 scrollbar-none">
      <button
        v-for="tab in ['ALL', 'Processing', 'Shipped', 'Delivered']"
        :key="tab"
        @click="activeTab = tab"
        class="pb-3 px-4 text-xs font-black tracking-widest uppercase border-b-2 transition-all whitespace-nowrap cursor-pointer"
        :class="activeTab === tab ? 'border-black text-black font-black' : 'border-transparent text-neutral-400 hover:text-black'"
      >
        <span v-if="tab === 'ALL'">Semua Pesanan</span>
        <span v-else-if="tab === 'Processing'">Diproses</span>
        <span v-else-if="tab === 'Shipped'">Dikirim</span>
        <span v-else-if="tab === 'Delivered'">Selesai</span>
      </button>
    </div>

    <!-- Orders List -->
    <div class="mt-8 space-y-6">
      <div 
        v-for="order in filteredOrders" 
        :key="order.id"
        class="border border-neutral-200 bg-white"
      >
        <!-- Order Card Header -->
        <div class="bg-neutral-50 px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-200 gap-3">
          <div class="space-y-0.5">
            <span class="font-mono text-xs font-bold text-neutral-800 uppercase tracking-widest">Order ID: {{ order.id }}</span>
            <p class="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">Tanggal Pesanan: {{ order.date }}</p>
          </div>
          
          <div class="flex items-center space-x-2">
            <!-- Status Badge -->
            <span 
              class="inline-flex items-center px-2.5 py-1 text-[8px] font-black uppercase tracking-widest border"
              :class="{
                'bg-yellow-50 text-yellow-800 border-yellow-200': order.status === 'Processing',
                'bg-blue-50 text-blue-800 border-blue-200': order.status === 'Shipped',
                'bg-green-50 text-green-800 border-green-200': order.status === 'Delivered'
              }"
            >
              <Clock v-if="order.status === 'Processing'" class="h-3 w-3 mr-1" />
              <Truck v-else-if="order.status === 'Shipped'" class="h-3 w-3 mr-1" />
              <CheckCircle v-else class="h-3 w-3 mr-1" />
              <span>
                {{ order.status === 'Processing' ? 'Diproses' : order.status === 'Shipped' ? 'Dikirim' : 'Selesai' }}
              </span>
            </span>
          </div>
        </div>

        <!-- Order Items List -->
        <div class="divide-y divide-neutral-100">
          <div 
            v-for="item in order.items" 
            :key="item.productId"
            class="p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6"
          >
            <div class="flex items-center space-x-4">
              <!-- Item Avatar/Emoji Placeholder -->
              <div class="h-16 w-14 bg-neutral-100 flex-shrink-0 flex items-center justify-center border border-neutral-200">
                <span class="text-3xl select-none">{{ item.emoji || '👕' }}</span>
              </div>
              <div class="space-y-1">
                <span class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">{{ item.category }}</span>
                <h3 class="text-xs font-bold text-black uppercase tracking-wide leading-tight">{{ item.name }}</h3>
                <p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">
                  Warna: {{ item.color }} | Ukuran: {{ item.size }} | Qty: {{ item.quantity }}
                </p>
                <p class="font-mono text-xs font-bold text-neutral-900 mt-1">Rp {{ item.price.toLocaleString('id-ID') }}</p>
              </div>
            </div>

            <!-- Review Actions (Only when Delivered) -->
            <div v-if="order.status === 'Delivered'" class="flex items-center">
              <button 
                v-if="!item.reviewed"
                @click="openReviewForm(order, item)"
                class="border border-black px-4 py-2 text-[10px] font-black tracking-widest uppercase bg-black text-white hover:bg-white hover:text-black transition-all rounded-none cursor-pointer"
              >
                Tulis Ulasan
              </button>
              <span 
                v-else
                class="border border-neutral-200 px-4 py-2 text-[10px] font-black tracking-widest uppercase bg-neutral-50 text-neutral-400 rounded-none flex items-center space-x-1"
              >
                <Check class="h-3 w-3 text-neutral-400" />
                <span>Sudah Diulas</span>
              </span>
            </div>
          </div>
        </div>

        <!-- Order Footer Section -->
        <div class="bg-neutral-50 px-6 py-4 border-t border-neutral-200 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <!-- Total Price display -->
          <div class="text-xs">
            <span class="text-neutral-500 uppercase font-semibold tracking-wider mr-2">TOTAL HARGA:</span>
            <span class="font-mono font-black text-black text-sm">Rp {{ order.total.toLocaleString('id-ID') }}</span>
          </div>

          <!-- Actions -->
          <div class="flex items-center space-x-2">
            <!-- Tracking timeline toggle -->
            <button 
              @click="toggleTracking(order.id)"
              class="border border-neutral-300 px-3.5 py-2 text-[9px] font-black uppercase tracking-widest bg-white hover:border-black transition-all rounded-none cursor-pointer flex items-center space-x-1"
            >
              <span>{{ openTracking[order.id] ? 'TUTUP PELACAKAN' : 'LACAK PENGIRIMAN' }}</span>
              <ChevronUp v-if="openTracking[order.id]" class="h-3.5 w-3.5" />
              <ChevronDown v-else class="h-3.5 w-3.5" />
            </button>

            <!-- Confirm arrived button (shipped status) -->
            <button 
              v-if="order.status === 'Shipped'"
              @click="confirmArrival(order.id)"
              class="border border-black px-3.5 py-2 text-[9px] font-black uppercase tracking-widest bg-black text-white hover:bg-white hover:text-black transition-all rounded-none cursor-pointer"
            >
              Pesanan Diterima
            </button>
          </div>
        </div>

        <!-- Shipment Timeline Log (Collapsible) -->
        <div v-if="openTracking[order.id]" class="border-t border-neutral-200 p-6 bg-white animate-fade-in">
          <h4 class="text-[10px] font-black uppercase tracking-widest text-black mb-4">STATUS LACAK PENGIRIMAN</h4>
          <div class="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-neutral-200">
            <!-- Processing Phase log -->
            <div class="relative flex items-start">
              <span class="absolute left-[-20px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-200 ring-4 ring-white">
                <Clock class="h-2.5 w-2.5 text-neutral-500" />
              </span>
              <div class="pl-4">
                <p class="text-xs font-bold text-neutral-800 uppercase tracking-wide">Pesanan Dibuat & Pembayaran Dikonfirmasi</p>
                <p class="text-[9px] text-neutral-400 font-mono mt-0.5">07:00 WIB &middot; Pembayaran Berhasil</p>
              </div>
            </div>

            <!-- Prep Phase log -->
            <div class="relative flex items-start">
              <span class="absolute left-[-20px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-200 ring-4 ring-white"
                :class="{'bg-black text-white ring-black/10': order.status === 'Processing'}">
                <Package class="h-2.5 w-2.5" :class="order.status === 'Processing' ? 'text-white' : 'text-neutral-500'" />
              </span>
              <div class="pl-4">
                <p class="text-xs font-bold uppercase tracking-wide" :class="order.status === 'Processing' ? 'text-black font-black' : 'text-neutral-600'">
                  Paket Sedang Dipersiapkan oleh Penjual
                </p>
                <p class="text-[9px] text-neutral-400 font-mono mt-0.5">09:30 WIB &middot; Gudang Utama YR, Jakarta</p>
              </div>
            </div>

            <!-- Shipped Phase log -->
            <div v-if="order.status !== 'Processing'" class="relative flex items-start">
              <span class="absolute left-[-20px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-200 ring-4 ring-white"
                :class="{'bg-black text-white ring-black/10': order.status === 'Shipped'}">
                <Truck class="h-2.5 w-2.5" :class="order.status === 'Shipped' ? 'text-white' : 'text-neutral-500'" />
              </span>
              <div class="pl-4">
                <p class="text-xs font-bold uppercase tracking-wide" :class="order.status === 'Shipped' ? 'text-black font-black' : 'text-neutral-600'">
                  Paket Diserahkan ke Kurir JNE Express (Resi: YR-JNE-99201)
                </p>
                <p class="text-[9px] text-neutral-400 font-mono mt-0.5">14:00 WIB &middot; Paket diambil dari Gudang Penjual</p>
              </div>
            </div>

            <!-- Transit Phase log -->
            <div v-if="order.status !== 'Processing'" class="relative flex items-start">
              <span class="absolute left-[-20px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-200 ring-4 ring-white"
                :class="{'bg-black text-white ring-black/10': order.status === 'Shipped'}">
                <Package class="h-2.5 w-2.5" :class="order.status === 'Shipped' ? 'text-white' : 'text-neutral-500'" />
              </span>
              <div class="pl-4">
                <p class="text-xs font-bold uppercase tracking-wide" :class="order.status === 'Shipped' ? 'text-black font-black' : 'text-neutral-600'">
                  Paket Transit di Pusat Sortir Gateway Hub
                </p>
                <p class="text-[9px] text-neutral-400 font-mono mt-0.5">19:15 WIB &middot; Pusat Sortir JNE Gateway Hub Jakarta</p>
              </div>
            </div>

            <!-- Out for Delivery log -->
            <div v-if="order.status === 'Delivered'" class="relative flex items-start">
              <span class="absolute left-[-20px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-200 ring-4 ring-white">
                <Truck class="h-2.5 w-2.5 text-neutral-500" />
              </span>
              <div class="pl-4">
                <p class="text-xs font-bold text-neutral-600 uppercase tracking-wide">Kurir Membawa Paket Menuju Alamat Tujuan</p>
                <p class="text-[9px] text-neutral-400 font-mono mt-0.5">08:00 WIB &middot; Kurir JNE sedang menuju ke lokasi Anda</p>
              </div>
            </div>

            <!-- Delivered Phase log -->
            <div v-if="order.status === 'Delivered'" class="relative flex items-start">
              <span class="absolute left-[-20px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-green-100 ring-4 ring-white">
                <CheckCircle class="h-2.5 w-2.5 text-green-600" />
              </span>
              <div class="pl-4">
                <p class="text-xs font-black text-green-700 uppercase tracking-wide">Pesanan Diterima oleh {{ order.customer }} (Penerima Sendiri)</p>
                <p class="text-[9px] text-neutral-400 font-mono mt-0.5">11:45 WIB &middot; Paket berhasil diserahkan dan ditandatangani</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredOrders.length === 0" class="text-center py-20 border border-dashed border-neutral-200">
        <Package class="h-10 w-10 text-neutral-300 mx-auto" />
        <h3 class="mt-4 text-xs font-black tracking-wider text-black uppercase">TIDAK ADA TRANSAKSI</h3>
        <p class="mt-1 text-xs text-neutral-500">Anda belum memiliki pesanan dengan status ini.</p>
        <router-link 
          to="/products"
          class="mt-6 inline-flex items-center text-xs font-black text-black underline underline-offset-4 uppercase tracking-widest"
        >
          Belanja Sekarang
          <ArrowRight class="h-4 w-4 ml-1.5" />
        </router-link>
      </div>
    </div>

    <!-- Write Review Modal (Shopee-Style Form Overlay) -->
    <div 
      v-if="isReviewModalOpen"
      class="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div class="flex min-h-screen items-center justify-center px-4 py-8 text-center sm:block sm:p-0">
        <!-- Backdrop -->
        <div @click="closeReviewForm" class="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"></div>
        <span class="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">&#8203;</span>

        <!-- Dialog Box -->
        <div class="inline-block w-full max-w-md sm:max-w-lg transform overflow-hidden rounded-none border border-black bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:align-middle animate-fade-in-up">
          <!-- Close Button -->
          <div class="absolute top-4 right-4">
            <button 
              @click="closeReviewForm"
              class="p-2 text-black hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <X class="h-4 w-4" />
            </button>
          </div>

          <div class="p-6">
            <h3 class="text-xs font-black tracking-widest uppercase text-black font-display border-b border-neutral-100 pb-3">TULIS ULASAN PRODUK</h3>
            
            <!-- Item Details preview -->
            <div class="mt-4 flex items-center space-x-3 p-3 bg-neutral-50 border border-neutral-150">
              <div class="h-10 w-9 bg-white flex items-center justify-center border border-neutral-200">
                <span class="text-xl select-none">{{ selectedProduct.emoji || '👕' }}</span>
              </div>
              <div class="text-[11px]">
                <p class="font-bold text-neutral-800 uppercase tracking-wide">{{ selectedProduct.name }}</p>
                <p class="text-neutral-400 font-bold uppercase tracking-wider mt-0.5">Warna: {{ selectedProduct.color }} | Ukuran: {{ selectedProduct.size }}</p>
              </div>
            </div>

            <!-- Star Rating selector -->
            <div class="mt-6 space-y-2">
              <p class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">BERIKAN RATING ANDA</p>
              <div class="flex items-center space-x-2">
                <button 
                  v-for="s in 5" 
                  :key="s"
                  @click="rating = s"
                  class="p-1 hover:scale-110 transition-transform cursor-pointer"
                >
                  <Star 
                    class="h-6 w-6 stroke-[1.5]"
                    :class="s <= rating ? 'fill-current text-yellow-500' : 'text-neutral-300'"
                  />
                </button>
                <span class="text-[10px] font-black tracking-wider text-black pl-2">
                  {{ rating === 5 ? 'SANGAT PUAS' : rating === 4 ? 'PUAS' : rating === 3 ? 'BIASA SAJA' : rating === 2 ? 'KURANG PUAS' : 'SANGAT KECEWA' }}
                </span>
              </div>
            </div>

            <!-- Comment input -->
            <div class="mt-6 space-y-2">
              <p class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">TULIS ULASAN</p>
              <textarea
                v-model="comment"
                rows="4"
                placeholder="Bagikan pengalaman Anda tentang kualitas barang, kemasan, kecepatan pengiriman, dll. agar pembeli lain terbantu."
                class="w-full rounded-none border border-neutral-200 p-3 text-xs tracking-wider outline-none focus:border-black transition-colors uppercase leading-relaxed font-sans"
              ></textarea>
            </div>

            <!-- Mock Media Attachment section -->
            <div class="mt-6 space-y-2">
              <div class="flex items-center justify-between">
                <p class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">LAMPIRKAN BUKTI (FOTO/VIDEO)</p>
                <span class="text-[8px] text-neutral-400 tracking-wider">MOCK FILE UPLOAD</span>
              </div>
              
              <div class="grid grid-cols-4 gap-2">
                <button
                  v-for="opt in mockMediaOptions"
                  :key="opt.id"
                  @click="toggleMockMedia(opt)"
                  class="relative aspect-square border bg-neutral-50 overflow-hidden cursor-pointer transition-all flex flex-col items-center justify-center p-1 group"
                  :class="{
                    'border-black ring-1 ring-black': opt.type === 'video' ? selectedVideo === opt.url : selectedImages.includes(opt.url),
                    'border-neutral-200 hover:border-black': opt.type === 'video' ? selectedVideo !== opt.url : !selectedImages.includes(opt.url)
                  }"
                >
                  <!-- Preview -->
                  <video 
                    v-if="opt.type === 'video'" 
                    :src="opt.url" 
                    class="h-full w-full object-cover opacity-60"
                    muted
                  ></video>
                  <img 
                    v-else 
                    :src="opt.url" 
                    class="h-full w-full object-cover" 
                  />

                  <!-- Play badge or Camera Icon Overlay -->
                  <div class="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition-colors">
                    <Play v-if="opt.type === 'video'" class="h-4 w-4 text-white fill-current shadow-xs" />
                  </div>

                  <!-- Selection Check badge -->
                  <div 
                    v-if="opt.type === 'video' ? selectedVideo === opt.url : selectedImages.includes(opt.url)"
                    class="absolute top-1 right-1 h-3.5 w-3.5 bg-black flex items-center justify-center border border-white"
                  >
                    <Check class="h-2 w-2 text-white" />
                  </div>
                </button>
              </div>
            </div>

            <!-- Submit action -->
            <div class="mt-8 pt-4 border-t border-neutral-100 flex space-x-3">
              <button 
                @click="closeReviewForm"
                class="flex-1 border border-neutral-200 px-4 py-2.5 text-[10px] font-black tracking-widest uppercase hover:bg-neutral-50 transition-colors rounded-none cursor-pointer text-center text-neutral-500"
              >
                BATAL
              </button>
              <button 
                @click="submitReview"
                class="flex-1 border border-black bg-black text-white hover:bg-neutral-800 px-4 py-2.5 text-[10px] font-black tracking-widest uppercase transition-colors rounded-none cursor-pointer text-center"
              >
                KIRIM ULASAN
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
