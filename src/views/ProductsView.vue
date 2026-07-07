<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Search, Star, ShoppingBag, X, SlidersHorizontal, ArrowRight, Play } from 'lucide-vue-next'
import { addToCart } from '../store/cart.js'
import { productsStore } from '../store/products.js'
import { alertStore } from '../store/alert.js'

const route = useRoute()

const categories = ['ALL', 'SHOES', 'HOODIES', 'T-SHIRTS', 'PANTS', 'OUTERWEAR', 'ACCESSORIES']

const searchQuery = ref('')
const selectedCategory = ref('ALL')
const selectedSort = ref('default')

// Modal detail states
const selectedProduct = ref(null)
const activeColorIndex = ref(0)
const selectedSize = ref('')
const activeTab = ref('detail')
const activeReviewMedia = ref(null)

const openReviewMedia = (type, url, review) => {
  activeReviewMedia.value = { type, url, review }
}

const closeReviewMedia = () => {
  activeReviewMedia.value = null
}

const handleQuery = () => {
  const catParam = route.query.category
  if (catParam) {
    if (['Men', 'Women', 'Accessories', 'Shoes'].includes(catParam)) {
      selectedCategory.value = 'ALL'
    }
  }
}

onMounted(() => {
  handleQuery()
  productsStore.load()
})

watch(() => route.query, () => {
  handleQuery()
})

const filteredProducts = computed(() => {
  let result = [...productsStore.list]

  if (selectedCategory.value !== 'ALL') {
    result = result.filter(p => p.category.toUpperCase() === selectedCategory.value)
  }

  const catParam = route.query.category
  if (catParam) {
    result = result.filter(p => p.gender === catParam || p.category === catParam)
  }

  if (searchQuery.value.trim() !== '') {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q)
    )
  }

  if (selectedSort.value === 'price-low') {
    result.sort((a, b) => a.price - b.price)
  } else if (selectedSort.value === 'price-high') {
    result.sort((a, b) => b.price - a.price)
  } else if (selectedSort.value === 'rating') {
    result.sort((a, b) => b.rating - a.rating)
  }

  return result
})

const selectedReviewRating = ref('ALL')

const openModal = (product) => {
  selectedProduct.value = product
  activeColorIndex.value = 0
  selectedSize.value = product.sizes ? product.sizes[0] : 'M'
  selectedReviewRating.value = 'ALL'
  activeTab.value = 'detail'
}

const closeModal = () => {
  selectedProduct.value = null
}

const filteredReviews = computed(() => {
  if (!selectedProduct.value || !selectedProduct.value.reviewsList) return []
  if (selectedReviewRating.value === 'ALL') return selectedProduct.value.reviewsList
  return selectedProduct.value.reviewsList.filter(r => r.rating === Number(selectedReviewRating.value))
})

const getReviewCount = (rating) => {
  if (!selectedProduct.value || !selectedProduct.value.reviewsList) return 0
  if (rating === 'ALL') return selectedProduct.value.reviewsList.length
  return selectedProduct.value.reviewsList.filter(r => r.rating === rating).length
}

const handleAddToCart = (product) => {
  const colorName = product.colors ? product.colors[activeColorIndex.value].name : 'Default'
  addToCart(product, colorName, selectedSize.value)
  closeModal()
  alertStore.show('BERHASIL', `${product.name} (${colorName} - Size ${selectedSize.value}) berhasil ditambahkan ke keranjang!`, 'success')
}

const quickAdd = (product) => {
  const colorName = product.colors ? product.colors[0].name : 'Default'
  const sizeValue = product.sizes ? product.sizes[0] : 'M'
  addToCart(product, colorName, sizeValue)
  alertStore.show('BERHASIL', `${product.name} berhasil ditambahkan ke keranjang!`, 'success')
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="border-b border-neutral-200 pb-6 flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-black text-black font-display uppercase tracking-tight">KOLEKSI PRODUK</h1>
        <p class="mt-1 text-xs text-neutral-400 uppercase tracking-widest">Minimalist styling, maximum functional comfort.</p>
      </div>
      <div v-if="$route.query.category" class="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center space-x-1">
        <span>FILTER: {{ $route.query.category }}</span>
        <button @click="$router.push('/products')" class="text-red-500 hover:underline pl-2 font-black">HAPUS</button>
      </div>
    </div>

    <!-- Filters Bar (Adidas styling) -->
    <div class="mt-8 flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between">
      <!-- Categories Slider -->
      <div class="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="selectedCategory = cat"
          class="rounded-none px-4 py-2.5 text-xs font-black tracking-widest whitespace-nowrap transition-all"
          :class="selectedCategory === cat ? 'bg-black text-white' : 'border border-neutral-200 bg-white text-neutral-600 hover:border-black'"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Search & Sort Tools -->
      <div class="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        <!-- Search Input -->
        <div class="relative flex-1 sm:w-64">
          <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search class="h-4 w-4 text-neutral-400" />
          </div>
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Cari produk..."
            class="w-full rounded-none border border-neutral-200 bg-white py-2.5 pl-9 pr-4 text-xs tracking-wider outline-none focus:border-black transition-colors uppercase"
          />
        </div>

        <!-- Sort Select -->
        <div class="relative">
          <select
            v-model="selectedSort"
            class="w-full sm:w-48 appearance-none rounded-none border border-neutral-200 bg-white px-4 py-2.5 pr-10 text-xs tracking-wider text-neutral-600 outline-none focus:border-black transition-colors uppercase"
          >
            <option value="default">URUTKAN: REKOMENDASI</option>
            <option value="price-low">HARGA: RENDAH - TINGGI</option>
            <option value="price-high">HARGA: TINGGI - RENDAH</option>
            <option value="rating">RATING TERBAIK</option>
          </select>
          <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <SlidersHorizontal class="h-4 w-4 text-neutral-400" />
          </div>
        </div>
      </div>
    </div>

    <!-- Product Grid (Classic Adidas rectangular tiles) -->
    <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-fade-in-up">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="group flex flex-col overflow-hidden border border-neutral-200 hover:border-black transition-all duration-200 bg-white"
      >
        <!-- Product Image Mock (renders first color image if available) -->
        <div 
          @click="openModal(product)"
          class="relative h-72 w-full bg-neutral-100 flex items-center justify-center overflow-hidden cursor-pointer"
        >
          <img 
            v-if="product.colors && product.colors.length > 0" 
            :src="product.colors[0].image" 
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span v-else class="text-6xl select-none">{{ product.emoji }}</span>

          <span
            v-if="product.badge"
            class="absolute top-4 left-4 bg-white border border-black px-2 py-0.5 text-[8px] font-black uppercase tracking-widest text-black"
          >
            {{ product.badge }}
          </span>
        </div>

        <!-- Details -->
        <div class="flex flex-1 flex-col p-4 border-t border-neutral-100">
          <span class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">{{ product.category }}</span>
          <h3 
            @click="openModal(product)"
            class="mt-1 text-xs font-bold text-black font-display cursor-pointer hover:underline uppercase tracking-wide"
          >
            {{ product.name }}
          </h3>

          <!-- Ratings -->
          <div class="mt-1.5 flex items-center space-x-1 text-yellow-500">
            <Star class="h-3 w-3 fill-current" />
            <span class="text-[11px] font-bold text-neutral-800">{{ product.rating }}</span>
            <span class="text-[10px] text-neutral-400">({{ product.reviews }})</span>
          </div>

          <!-- Price & Button -->
          <div class="mt-6 flex items-center justify-between pt-4 border-t border-neutral-100">
            <span class="font-mono text-xs font-bold text-neutral-900">Rp {{ product.price.toLocaleString('id-ID') }}</span>
            <div class="flex items-center space-x-1.5">
              <button 
                @click="openModal(product)"
                class="border border-black px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all"
              >
                DETAIL
              </button>
              <button
                @click="quickAdd(product)"
                class="rounded-none border border-black px-3 py-1.5 text-[10px] font-black uppercase tracking-widest bg-black text-white hover:bg-white hover:text-black transition-all"
              >
                ADD
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredProducts.length === 0" class="mt-20 flex flex-col items-center justify-center space-y-4 text-center">
      <div class="rounded-none border border-black p-5 text-neutral-400">
        <Search class="h-8 w-8 text-black" />
      </div>
      <div>
        <h3 class="text-xs font-black tracking-wider text-black uppercase">PRODUK TIDAK DITEMUKAN</h3>
        <p class="mt-1 text-xs text-neutral-500">Silakan sesuaikan filter atau kata pencarian Anda.</p>
      </div>
      <button 
        @click="searchQuery = ''; selectedCategory = 'ALL'; $router.push('/products')"
        class="text-xs font-black text-black underline underline-offset-4 uppercase tracking-widest"
      >
        Hapus Semua Filter
      </button>
    </div>

    <!-- Product Detail Modal (Adidas Stark Style with Gallery and Options) -->
    <div 
      v-if="selectedProduct" 
      class="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div class="flex min-h-screen items-center justify-center px-4 py-8 text-center sm:block sm:p-0">
        <!-- Backdrop -->
        <div @click="closeModal" class="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"></div>
        <span class="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">&#8203;</span>

        <!-- Dialog Box -->
        <div class="inline-block w-full max-w-md sm:max-w-3xl transform overflow-hidden rounded-none border border-black bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:align-middle animate-fade-in-up">
          <div class="absolute top-4 right-4">
            <button 
              @click="closeModal"
              class="p-2 text-black hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <X class="h-4 w-4" />
            </button>
          </div>

          <div class="p-4 sm:p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Visual Gallery (Changes with Color Selector) -->
              <div class="flex flex-col space-y-3">
                <div class="h-48 sm:h-64 bg-neutral-50 border border-neutral-200 flex items-center justify-center overflow-hidden">
                  <img 
                    v-if="selectedProduct.colors && selectedProduct.colors.length > 0" 
                    :src="selectedProduct.colors[activeColorIndex].image" 
                    class="h-full w-full object-cover"
                  />
                  <span v-else class="text-6xl select-none">{{ selectedProduct.emoji }}</span>
                </div>
                <!-- Mini thumbnails of colors -->
                <div class="flex items-center space-x-2">
                  <button 
                    v-for="(col, idx) in selectedProduct.colors" 
                    :key="col.name"
                    @click="activeColorIndex = idx"
                    class="h-10 w-8 border transition-all overflow-hidden cursor-pointer"
                    :class="activeColorIndex === idx ? 'border-black ring-1 ring-black' : 'border-neutral-200'"
                  >
                    <img :src="col.image" class="h-full w-full object-cover" />
                  </button>
                </div>
              </div>

              <!-- Product Info & Tabs -->
              <div class="flex flex-col">
                <!-- Product Header Info -->
                <div class="space-y-2 pb-4 border-b border-neutral-100">
                  <span class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">{{ selectedProduct.category }}</span>
                  <h2 class="text-base font-black text-black font-display uppercase tracking-wide leading-tight">{{ selectedProduct.name }}</h2>
                  <div class="flex items-center justify-between mt-1">
                    <span class="font-mono text-sm font-bold text-neutral-900">Rp {{ selectedProduct.price.toLocaleString('id-ID') }}</span>
                    
                    <!-- Clickable star rating summary -->
                    <button 
                      @click="activeTab = 'reviews'"
                      class="flex items-center space-x-1 text-black cursor-pointer hover:opacity-75 transition-opacity"
                      title="Klik untuk melihat ulasan"
                    >
                      <Star class="h-3 w-3 fill-current text-yellow-500" />
                      <span class="text-[10px] font-black text-black">{{ selectedProduct.rating }}</span>
                      <span class="text-[10px] text-neutral-400 font-sans tracking-wide">({{ selectedProduct.reviews }} ulasan)</span>
                    </button>
                  </div>
                </div>

                <!-- Tabs Navigation -->
                <div class="flex border-b border-neutral-200 mt-4 mb-4">
                  <button 
                    @click="activeTab = 'detail'"
                    class="flex-1 pb-2.5 text-[9px] font-black tracking-widest uppercase border-b-2 transition-all cursor-pointer"
                    :class="activeTab === 'detail' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
                  >
                    DETAIL & PILIHAN
                  </button>
                  <button 
                    @click="activeTab = 'reviews'"
                    class="flex-1 pb-2.5 text-[9px] font-black tracking-widest uppercase border-b-2 transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    :class="activeTab === 'reviews' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
                  >
                    <span>ULASAN</span>
                    <span class="bg-neutral-100 px-1.5 py-0.5 text-[9px] font-bold" :class="activeTab === 'reviews' ? 'text-black font-black' : 'text-neutral-500'">
                      {{ selectedProduct.reviews }}
                    </span>
                  </button>
                </div>

                <!-- Tab 1: Detail & Purchase -->
                <div v-if="activeTab === 'detail'" class="space-y-4 flex-1 flex flex-col justify-between">
                  <div class="space-y-4">
                    <p class="text-[11px] text-neutral-500 leading-relaxed font-sans uppercase tracking-wider">
                      {{ selectedProduct.description }}
                    </p>

                    <!-- Color Selection Swatches -->
                    <div class="space-y-1.5">
                      <p class="text-[9px] font-black tracking-widest text-neutral-400 uppercase">WARNA: {{ selectedProduct.colors[activeColorIndex].name }}</p>
                      <div class="flex items-center space-x-2">
                        <button
                          v-for="(color, index) in selectedProduct.colors"
                          :key="color.name"
                          @click="activeColorIndex = index"
                          class="h-6 w-6 border rounded-none transition-all flex items-center justify-center cursor-pointer hover:scale-110"
                          :style="{ backgroundColor: color.value }"
                          :class="activeColorIndex === index ? 'ring-1 ring-black ring-offset-1 border-black' : 'border-neutral-300'"
                          :title="color.name"
                        ></button>
                      </div>
                    </div>

                    <!-- Size Selection Boxes -->
                    <div class="space-y-1.5">
                      <p class="text-[9px] font-black tracking-widest text-neutral-400 uppercase">PILIH UKURAN: {{ selectedSize }}</p>
                      <div class="flex flex-wrap gap-1.5">
                        <button
                          v-for="sz in selectedProduct.sizes"
                          :key="sz"
                          @click="selectedSize = sz"
                          class="h-8 w-10 border text-[10px] font-black flex items-center justify-center transition-all cursor-pointer hover:border-black"
                          :class="selectedSize === sz ? 'bg-black text-white border-black' : 'bg-white text-black border-neutral-200'"
                        >
                          {{ sz }}
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Add to Cart (Bottom-anchored in Tab 1) -->
                  <div class="mt-8 pt-4 border-t border-neutral-100">
                    <button 
                      @click="handleAddToCart(selectedProduct)"
                      class="w-full flex items-center justify-center space-x-2 bg-black hover:bg-neutral-800 text-white hover:text-white px-4 py-3 text-[10px] font-black tracking-widest uppercase transition-colors rounded-none cursor-pointer"
                    >
                      <ShoppingBag class="h-3.5 w-3.5" />
                      <span>MASUKKAN KERANJANG</span>
                    </button>
                  </div>
                </div>

                <!-- Tab 2: Reviews -->
                <div v-if="activeTab === 'reviews'" class="space-y-4 flex-1 flex flex-col h-[320px]">
                  <!-- Rating Summary Card -->
                  <div class="bg-neutral-50 p-3 border border-neutral-100 flex items-center justify-between">
                    <div>
                      <p class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">RATING KESELURUHAN</p>
                      <div class="flex items-baseline space-x-1.5 mt-0.5">
                        <span class="text-2xl font-black text-black font-mono leading-none">{{ selectedProduct.rating }}</span>
                        <span class="text-[10px] text-neutral-400">/ 5.0</span>
                      </div>
                      <div class="flex items-center text-yellow-500 mt-1">
                        <Star 
                          v-for="s in 5" 
                          :key="s"
                          class="h-3 w-3"
                          :class="s <= Math.round(selectedProduct.rating) ? 'fill-current' : 'text-neutral-200'"
                        />
                      </div>
                    </div>
                    
                    <!-- Rating breakdown bar representation -->
                    <div class="flex-1 max-w-[140px] space-y-1 pl-4 border-l border-neutral-200 hidden sm:block">
                      <div 
                        v-for="stars in [5, 4, 3, 2, 1]" 
                        :key="stars"
                        class="flex items-center text-[8px] text-neutral-500"
                      >
                        <span class="w-3 text-right mr-1">{{ stars }}</span>
                        <Star class="h-2 w-2 fill-current text-yellow-500 mr-1.5" />
                        <div class="flex-1 h-1 bg-neutral-200 overflow-hidden">
                          <div 
                            class="h-full bg-black" 
                            :style="{ width: `${getReviewCount('ALL') > 0 ? (getReviewCount(stars) / getReviewCount('ALL')) * 100 : 0}%` }"
                          ></div>
                        </div>
                        <span class="w-4 text-left ml-1.5 font-mono text-[8px]">{{ getReviewCount(stars) }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Star Filter Tabs -->
                  <div class="flex items-center space-x-1 overflow-x-auto pb-1.5 border-b border-neutral-100 scrollbar-none">
                    <button
                      v-for="rate in ['ALL', 5, 4, 3, 2, 1]"
                      :key="rate"
                      @click="selectedReviewRating = rate"
                      class="px-2.5 py-1.5 border text-[8px] font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap"
                      :class="selectedReviewRating === rate 
                        ? 'bg-black text-white border-black' 
                        : 'bg-white text-neutral-500 border-neutral-200 hover:border-black hover:text-black'"
                    >
                      {{ rate === 'ALL' ? 'SEMUA' : `${rate}★` }} ({{ getReviewCount(rate) }})
                    </button>
                  </div>

                  <!-- Reviews Scroll List -->
                  <div class="flex-1 overflow-y-auto pr-1 space-y-3.5 scrollbar-thin scrollbar-thumb-neutral-200 select-text">
                    <div 
                      v-for="rev in filteredReviews" 
                      :key="rev.id"
                      class="border-b border-neutral-100 pb-3 last:border-0 last:pb-0 space-y-1.5"
                    >
                      <div class="flex items-center justify-between text-[9px]">
                        <div class="flex items-center space-x-1.5">
                          <div class="h-5 w-5 bg-neutral-100 border border-neutral-200 flex items-center justify-center font-bold text-neutral-600 uppercase text-[8px]">
                            {{ rev.username.substring(0, 2) }}
                          </div>
                          <span class="font-black text-black lowercase">{{ rev.username }}</span>
                        </div>
                        <span class="text-neutral-400 font-sans font-medium">{{ rev.date }}</span>
                      </div>
                      
                      <!-- Stars display -->
                      <div class="flex items-center text-yellow-500">
                        <Star 
                          v-for="s in 5" 
                          :key="s"
                          class="h-2.5 w-2.5"
                          :class="s <= rev.rating ? 'fill-current' : 'text-neutral-200'"
                        />
                      </div>

                      <p class="text-[10px] text-neutral-600 font-sans uppercase tracking-wide leading-relaxed pl-6">
                        {{ rev.comment }}
                      </p>

                      <!-- Attached Images & Videos (Proof of Delivery, etc.) -->
                      <div v-if="(rev.images && rev.images.length > 0) || rev.video" class="flex flex-wrap gap-2 pl-6 pt-1">
                        <!-- Video Thumbnail -->
                        <div 
                          v-if="rev.video"
                          @click="openReviewMedia('video', rev.video, rev)"
                          class="relative h-12 w-12 border border-neutral-200 bg-black overflow-hidden cursor-pointer hover:border-black transition-colors group"
                        >
                          <video :src="rev.video" class="h-full w-full object-cover opacity-70 group-hover:scale-105 transition-transform" muted playsinline></video>
                          <div class="absolute inset-0 flex items-center justify-center bg-black/35 group-hover:bg-black/10 transition-colors">
                            <Play class="h-4 w-4 text-white fill-current" />
                          </div>
                        </div>

                        <!-- Image Thumbnails -->
                        <div 
                          v-for="img in rev.images" 
                          :key="img"
                          @click="openReviewMedia('image', img, rev)"
                          class="h-12 w-12 border border-neutral-200 bg-neutral-50 overflow-hidden cursor-pointer hover:border-black transition-colors"
                        >
                          <img :src="img" class="h-full w-full object-cover hover:scale-105 transition-transform" />
                        </div>
                      </div>
                    </div>

                    <!-- Empty Reviews -->
                    <div v-if="filteredReviews.length === 0" class="text-center py-10 text-[9px] text-neutral-400 font-sans uppercase tracking-widest">
                      Tidak ada ulasan dengan rating ini
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox for Review Media -->
    <div 
      v-if="activeReviewMedia" 
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 transition-opacity animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <!-- Click background to close -->
      <div @click="closeReviewMedia" class="absolute inset-0"></div>
      
      <!-- Lightbox Main Frame (Dual Panel) -->
      <div class="relative w-full max-w-5xl h-[85vh] md:h-[70vh] bg-neutral-950 border border-neutral-800 flex flex-col md:flex-row overflow-hidden shadow-2xl z-10 mx-4">
        <!-- Close Button -->
        <button 
          @click="closeReviewMedia" 
          class="absolute top-4 right-4 p-2 text-white hover:bg-neutral-800 transition-colors cursor-pointer z-20 bg-black/50 md:bg-transparent"
        >
          <X class="h-5 w-5" />
        </button>

        <!-- Left Column: Expanded Media Viewer (Cinema Mode) -->
        <div class="flex-1 bg-black flex items-center justify-center p-4 relative min-h-0">
          <img 
            v-if="activeReviewMedia.type === 'image'" 
            :src="activeReviewMedia.url" 
            class="max-w-full max-h-full object-contain" 
          />
          <video 
            v-else-if="activeReviewMedia.type === 'video'" 
            :src="activeReviewMedia.url" 
            controls 
            autoplay 
            class="max-w-full max-h-full object-contain bg-black"
          ></video>
        </div>

        <!-- Right Column: Sidebar Review Info -->
        <div class="w-full md:w-80 h-2/5 md:h-full bg-neutral-900 text-white p-4 md:p-6 flex flex-col justify-between overflow-y-auto select-text border-t md:border-t-0 md:border-l border-neutral-800">
          <div class="space-y-4">
            <!-- Header: Avatar, Name, Date -->
            <div class="border-b border-neutral-800 pb-3">
              <div class="flex items-center space-x-2">
                <div class="h-6 w-6 bg-neutral-800 border border-neutral-700 flex items-center justify-center font-bold text-neutral-300 uppercase text-[9px]">
                  {{ activeReviewMedia.review.username.substring(0, 2) }}
                </div>
                <div>
                  <p class="text-xs font-black lowercase leading-none">{{ activeReviewMedia.review.username }}</p>
                  <p class="text-[9px] text-neutral-500 font-medium font-sans mt-0.5">{{ activeReviewMedia.review.date }}</p>
                </div>
              </div>
              
              <!-- Stars -->
              <div class="flex items-center text-yellow-500 mt-2">
                <Star 
                  v-for="s in 5" 
                  :key="s"
                  class="h-3 w-3"
                  :class="s <= activeReviewMedia.review.rating ? 'fill-current' : 'text-neutral-700'"
                />
              </div>
            </div>

            <!-- Comment text -->
            <div class="space-y-1">
              <p class="text-[9px] font-black text-neutral-500 uppercase tracking-widest">KOMENTAR</p>
              <p class="text-xs text-neutral-200 font-sans leading-relaxed uppercase tracking-wider">
                {{ activeReviewMedia.review.comment }}
              </p>
            </div>
          </div>

          <!-- Other media thumbnails from the same review -->
          <div v-if="(activeReviewMedia.review.images && activeReviewMedia.review.images.length > 0) || activeReviewMedia.review.video" class="mt-6 pt-4 border-t border-neutral-800">
            <p class="text-[9px] font-black text-neutral-500 uppercase tracking-widest mb-2">MEDIA ULASAN</p>
            <div class="flex flex-wrap gap-2">
              <!-- Video thumbnail -->
              <button 
                v-if="activeReviewMedia.review.video"
                @click="openReviewMedia('video', activeReviewMedia.review.video, activeReviewMedia.review)"
                class="relative h-10 w-10 border overflow-hidden cursor-pointer transition-colors"
                :class="activeReviewMedia.url === activeReviewMedia.review.video ? 'border-yellow-500 ring-1 ring-yellow-500' : 'border-neutral-700 hover:border-white'"
              >
                <video :src="activeReviewMedia.review.video" class="h-full w-full object-cover opacity-60" muted></video>
                <div class="absolute inset-0 flex items-center justify-center bg-black/35">
                  <Play class="h-3 w-3 text-white fill-current" />
                </div>
              </button>

              <!-- Image thumbnails -->
              <button 
                v-for="img in activeReviewMedia.review.images" 
                :key="img"
                @click="openReviewMedia('image', img, activeReviewMedia.review)"
                class="h-10 w-10 border overflow-hidden cursor-pointer transition-colors"
                :class="activeReviewMedia.url === img ? 'border-yellow-500 ring-1 ring-yellow-500' : 'border-neutral-700 hover:border-white'"
              >
                <img :src="img" class="h-full w-full object-cover" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
