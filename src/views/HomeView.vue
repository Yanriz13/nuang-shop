<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { ArrowRight, Star, ShoppingBag, X, ChevronLeft, ChevronRight, Play } from 'lucide-vue-next'
import { addToCart } from '../store/cart.js'
import { productsStore } from '../store/products.js'
import { alertStore } from '../store/alert.js'

const featuredProducts = computed(() => {
  return productsStore.list.slice(0, 3)
})

const categories = [
  { name: 'MEN CODES', tag: 'Men', image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=600' },
  { name: 'WOMEN CODES', tag: 'Women', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600' },
  { name: 'ACCESSORIES', tag: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600' }
]

const trendingItems = [
  {
    title: 'VOMERO PLUS',
    subtitle: 'MAXIMUM COMFORT',
    buttonText: 'SHOP RUNNING',
    image: 'https://images.unsplash.com/photo-1502224562085-639556652f33?q=80&w=800',
    link: '/products?category=Shoes'
  },
  {
    title: 'RETRO RUNNING',
    subtitle: 'BUILT ON 2000S ENERGY',
    buttonText: 'SHOP',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800',
    link: '/products?category=Shoes'
  },
  {
    title: 'YR LUXURY COLLECTION',
    subtitle: 'ELEGANCE & PERFORMANCE',
    buttonText: 'SHOP NOW',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800',
    link: '/products?category=T-Shirts'
  }
]

const collections = [
  { name: 'SIGNATURE POLOS', image: '/products/yr-polo-black.jpg', link: '/products?category=T-Shirts' },
  { name: 'LUXURY SNEAKERS', image: '/products/yr-shoe-leather-white.jpg', link: '/products?category=Shoes' },
  { name: 'ELEGANT HOODIES', image: '/products/yr-hoodie-black.jpg', link: '/products?category=Hoodies' },
  { name: 'LUXE OUTERWEAR', image: '/products/yr-bomber-black.jpg', link: '/products?category=Outerwear' }
]

const spotlightItems = [
  { name: 'Air Jordan 1 Low', image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=150', link: '/products?category=Shoes' },
  { name: 'Dunk', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=150', link: '/products?category=Shoes' },
  { name: 'Air Force 1', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=150', link: '/products?category=Shoes' },
  { name: 'Golf', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=150', link: '/products?category=T-Shirts' },
  { name: 'Vomero Plus', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=150', link: '/products?category=Shoes' },
  { name: 'Pegasus 42', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=150', link: '/products?category=Shoes' },
  { name: 'P-6000', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=150', link: '/products?category=Shoes' },
  { name: 'Air Max 95', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=150', link: '/products?category=Shoes' },
  { name: 'Sandals & Slides', image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=150', link: '/products?category=Accessories' },
  { name: 'Free Metcon', image: 'https://images.unsplash.com/photo-1514989940723-e8a5a635b7eb?q=80&w=150', link: '/products?category=Shoes' },
  { name: 'Look of Football', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=150', link: '/products?category=T-Shirts' },
  { name: '24.7 Collection', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=150', link: '/products?category=Hoodies' },
  { name: 'NTK Jersey', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=150', link: '/products?category=T-Shirts' },
  { name: 'ACG', image: 'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?q=80&w=150', link: '/products?category=Outerwear' },
  { name: 'Cortez', image: 'https://images.unsplash.com/photo-1595341888016-a392ef8527f8?q=80&w=150', link: '/products?category=Shoes' },
  { name: 'Zoom Vapor 12', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=150', link: '/products?category=Shoes' }
]

// Modal Product Detail States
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

// Collections slider ref & logic
const collectionsContainer = ref(null)
const scrollCollections = (direction) => {
  if (collectionsContainer.value) {
    const scrollAmount = direction === 'left' ? -260 : 260
    collectionsContainer.value.scrollBy({ left: scrollAmount, behavior: 'smooth' })
  }
}

// Hero Slider States & Setup
const currentSlide = ref(0)
const slideInterval = ref(null)

const slides = [
  {
    tag: 'STYLE. COMFORT. IDENTITY.',
    title: 'THE ART OF\nMODERN LUXURY.',
    subtitle: 'ELEVATED MINIMALIST SPORTSWEAR CRAFTED WITH PREMIUM ORGANIC MATERIALS. CUSTOM DESIGNS TAILORED FOR ULTIMATE VISUAL DISTINCTION AND EASE.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600',
    link: '/products',
    buttonText: 'BELANJA SEKARANG'
  },
  {
    tag: 'NEW EXCLUSIVE RELEASES',
    title: 'SARTORIAL\nDISTINCTION.',
    subtitle: 'EXPLORE OUR NEW SATIN BOMBER JACKETS AND THICK PIQUE POLOS EMBELLISHED WITH DELICATE GOLD TRIMS AND MONOGRAMS.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600',
    link: '/products?category=Outerwear',
    buttonText: 'JELAJAHI KOLEKSI'
  },
  {
    tag: 'YR LUXURY FOOTWEAR',
    title: 'WALK WITH\nCONFIDENCE.',
    subtitle: 'STEP IN STYLE WITH PREMIUM CALFSKIN LEATHER SNEAKERS AND COMFY MESH RUNNERS FINISHED WITH LOGO STITCHING.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1600',
    link: '/products?category=Shoes',
    buttonText: 'LIHAT SEPATU'
  }
]

const startSlideTimer = () => {
  slideInterval.value = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length
  }, 6000)
}

const stopSlideTimer = () => {
  if (slideInterval.value) {
    clearInterval(slideInterval.value)
  }
}

const setSlide = (index) => {
  currentSlide.value = index
  stopSlideTimer()
  startSlideTimer()
}

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
  stopSlideTimer()
  startSlideTimer()
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
  stopSlideTimer()
  startSlideTimer()
}

onMounted(() => {
  productsStore.load()
  startSlideTimer()
})

onBeforeUnmount(() => {
  stopSlideTimer()
})
</script>

<template>
  <div class="space-y-16 pb-20">
    <!-- Hero Slider (Luxury Ken Burns Crossfade Carousel) -->
    <section class="relative bg-neutral-950 text-white min-h-[580px] sm:min-h-[620px] overflow-hidden flex items-center group">
      <!-- Slides -->
      <div 
        v-for="(slide, index) in slides" 
        :key="index"
        class="absolute inset-0 transition-all duration-1000 ease-in-out"
        :class="currentSlide === index ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'"
      >
        <!-- Background Image with Ken Burns zoom when active -->
        <div 
          class="absolute inset-0 bg-cover bg-center transition-transform"
          :class="currentSlide === index ? 'animate-ken-burns' : ''"
          :style="{ backgroundImage: `url(${slide.image})` }"
        ></div>
        
        <!-- Dark Overlay -->
        <div class="absolute inset-0 bg-black/60"></div>

        <!-- Content -->
        <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 w-full h-full flex items-center z-15">
          <div class="max-w-xl text-left space-y-6">
            <p 
              class="text-[10px] sm:text-xs font-black tracking-widest uppercase text-[#d4af37] bg-black border border-[#d4af37] px-3 py-1.5 inline-block font-display transition-all duration-700 transform"
              :class="currentSlide === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
            >
              {{ slide.tag }}
            </p>
            
            <h1 
              class="text-4xl font-black tracking-widest sm:text-6xl uppercase font-display leading-none text-white transition-all duration-700 delay-150 transform whitespace-pre-line"
              :class="currentSlide === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
            >
              {{ slide.title }}
            </h1>
            
            <p 
              class="text-xs sm:text-sm text-neutral-300 font-sans tracking-wide leading-relaxed uppercase transition-all duration-700 delay-300 transform"
              :class="currentSlide === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
            >
              {{ slide.subtitle }}
            </p>
            
            <div 
              class="pt-4 flex flex-wrap gap-4 transition-all duration-700 delay-450 transform"
              :class="currentSlide === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
            >
              <router-link 
                :to="slide.link"
                class="adidas-btn-white group"
              >
                <span>{{ slide.buttonText }}</span>
                <ArrowRight class="h-4.5 w-4.5 ml-3 group-hover:translate-x-1 transition-transform" />
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation Arrows (Luxury minimal layout, hidden on mobile) -->
      <button 
        @click="prevSlide"
        class="absolute left-6 z-20 text-white/50 hover:text-white p-3 border border-white/20 hover:border-white bg-black/20 hover:bg-black/40 rounded-full transition-all opacity-0 group-hover:opacity-100 hidden md:block cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft class="h-5 w-5" />
      </button>
      
      <button 
        @click="nextSlide"
        class="absolute right-6 z-20 text-white/50 hover:text-white p-3 border border-white/20 hover:border-white bg-black/20 hover:bg-black/40 rounded-full transition-all opacity-0 group-hover:opacity-100 hidden md:block cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight class="h-5 w-5" />
      </button>

      <!-- Indicator Dashes with Progress Effect -->
      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        <button
          v-for="(slide, index) in slides"
          :key="index"
          @click="setSlide(index)"
          class="group/indicator relative h-1 w-12 sm:w-16 bg-white/20 cursor-pointer overflow-hidden"
          :aria-label="`Go to slide ${index + 1}`"
        >
          <!-- Active sliding progress indicator bar -->
          <span 
            class="absolute top-0 left-0 h-full bg-[#d4af37] transition-all"
            :class="currentSlide === index ? 'w-full duration-[6000ms] ease-linear' : 'w-0 duration-0'"
          ></span>
        </button>
      </div>
    </section>

    <!-- Categories Grid (Real Unsplash image background, no emoji with 3D tilt) -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 preserve-3d">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          v-for="cat in categories" 
          :key="cat.name"
          class="relative h-96 group overflow-hidden border border-black cursor-pointer bg-neutral-900 bg-cover bg-center tilt-card-3d"
          :style="{ backgroundImage: `url(${cat.image})` }"
          @click="$router.push(`/products?category=${cat.tag}`)"
        >
          <!-- Text overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent flex flex-col justify-end p-6 pop-3d">
            <h3 class="font-display text-xl font-black text-white uppercase tracking-wider group-hover:underline decoration-2 underline-offset-4">
              {{ cat.name }}
            </h3>
            <span class="text-[10px] text-neutral-300 font-bold uppercase tracking-widest mt-1 flex items-center">
              Lihat Koleksi <ArrowRight class="h-3 w-3 ml-1.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Trending Section (Matches the Nike Screenshot layout with 3D tilt effects) -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 preserve-3d">
      <h2 class="text-2xl font-black uppercase tracking-tight font-display mb-6">TRENDING</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          v-for="item in trendingItems" 
          :key="item.title"
          class="relative h-[480px] bg-neutral-900 bg-cover bg-center flex flex-col justify-end p-8 border border-neutral-200 hover:border-black transition-all tilt-card-3d"
          :style="{ backgroundImage: `url(${item.image})` }"
        >
          <!-- Subtle overlay -->
          <div class="absolute inset-0 bg-black/30"></div>
          
          <!-- Content overlay -->
          <div class="relative space-y-2 text-white z-10 pop-3d">
            <p class="text-xs font-black uppercase tracking-widest text-neutral-300">{{ item.title }}</p>
            <h3 class="text-lg font-black uppercase tracking-tight leading-tight">{{ item.subtitle }}</h3>
            <div class="pt-2">
              <router-link 
                :to="item.link" 
                class="inline-block bg-white text-black font-black uppercase tracking-widest text-[10px] px-6 py-2.5 hover:bg-neutral-200 transition-colors border border-white"
              >
                {{ item.buttonText }}
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Shop by Collection Section (Compact and Elegant cards) -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Title & Slide Controls -->
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-black uppercase tracking-widest font-display text-gold-gradient">SHOP BY COLLECTION</h2>
        <div class="flex items-center space-x-2">
          <button 
            @click="scrollCollections('left')" 
            class="h-8 w-8 rounded-full bg-neutral-50 hover:bg-[#d4af37] hover:text-black text-black flex items-center justify-center transition-all focus:outline-none border border-neutral-200 shadow-xs cursor-pointer"
            aria-label="Scroll Left"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button 
            @click="scrollCollections('right')" 
            class="h-8 w-8 rounded-full bg-neutral-50 hover:bg-[#d4af37] hover:text-black text-black flex items-center justify-center transition-all focus:outline-none border border-neutral-200 shadow-xs cursor-pointer"
            aria-label="Scroll Right"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>
      </div>

      <!-- Horizontal scroll container with smaller elegant sizing -->
      <div 
        ref="collectionsContainer"
        class="flex overflow-x-auto gap-6 pb-4 scroll-smooth scrollbar-none snap-x snap-mandatory preserve-3d"
        style="-ms-overflow-style: none; scrollbar-width: none;"
      >
        <div 
          v-for="col in collections" 
          :key="col.name"
          @click="$router.push(col.link)"
          class="min-w-[180px] sm:min-w-[220px] flex-none group cursor-pointer snap-start"
        >
          <!-- Smaller, more elegant height layout (h-72/288px) -->
          <div class="h-72 bg-[#FAF8F5] overflow-hidden border border-neutral-200 group-hover:border-[#d4af37] transition-all duration-300 tilt-card-3d shadow-sm">
            <img :src="col.image" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103" />
          </div>
          <h3 class="mt-3 text-[10px] font-black uppercase tracking-widest text-black group-hover:text-[#d4af37] transition-colors pop-3d">
            {{ col.name }}
          </h3>
        </div>
      </div>
    </section>

    <!-- Featured Products (Popular Products with 3D Tilt) -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 preserve-3d">
      <div class="flex items-end justify-between border-b border-neutral-200 pb-4">
        <div>
          <h2 class="text-2xl font-black uppercase tracking-tight font-display">PRODUK TERPOPULER</h2>
          <p class="text-xs text-neutral-500 uppercase tracking-widest mt-1">Dapatkan item paling dicari sebelum kehabisan.</p>
        </div>
        <router-link 
          to="/products"
          class="group hidden sm:flex items-center space-x-1 text-xs font-bold text-black uppercase tracking-widest hover:underline"
        >
          <span>LIHAT SEMUA</span>
          <ArrowRight class="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </router-link>
      </div>

      <!-- Products Grid -->
      <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div 
          v-for="product in featuredProducts" 
          :key="product.id"
          class="group flex flex-col overflow-hidden border border-neutral-200 hover:border-black transition-all duration-200 bg-white tilt-card-3d"
        >
          <!-- Product image mock -->
          <div 
            @click="openModal(product)"
            class="relative h-80 w-full bg-neutral-100 flex items-center justify-center overflow-hidden cursor-pointer"
          >
            <img 
              v-if="product.colors && product.colors.length > 0" 
              :src="product.colors[0].image" 
              class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span v-else class="text-6xl select-none">{{ product.emoji }}</span>

            <span 
              v-if="product.badge"
              class="absolute top-4 left-4 bg-white border border-black text-[9px] font-black uppercase tracking-widest px-2.5 py-1 text-black font-display"
            >
              {{ product.badge }}
            </span>
          </div>

          <!-- Product Details -->
          <div class="flex flex-1 flex-col p-5 border-t border-neutral-100 pop-3d">
            <span class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">{{ product.category }}</span>
            <h3 
              @click="openModal(product)"
              class="mt-1 text-sm font-bold text-black font-display uppercase tracking-wide cursor-pointer hover:underline"
            >
              {{ product.name }}
            </h3>

            <!-- Star Rating -->
            <div class="mt-1.5 flex items-center space-x-1 text-yellow-500">
              <Star class="h-3.5 w-3.5 fill-current" />
              <span class="text-xs font-bold text-neutral-800">{{ product.rating }}</span>
              <span class="text-[10px] text-neutral-400">({{ product.reviews }})</span>
            </div>

            <!-- Price and Cart Button -->
            <div class="mt-6 flex items-center justify-between pt-4 border-t border-neutral-100">
              <span class="font-mono font-bold text-black text-sm">Rp {{ product.price.toLocaleString('id-ID') }}</span>
              <button 
                @click="openModal(product)"
                class="rounded-none border border-black px-4 py-2 text-[10px] font-black uppercase tracking-widest bg-black text-white hover:bg-white hover:text-black transition-all font-display"
              >
                LIHAT DETAIL
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Spotlight / Choices Grid Section -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-neutral-200 pt-16 text-center space-y-12">
      <div class="space-y-4 max-w-xl mx-auto">
        <h2 class="text-4xl font-black tracking-widest uppercase font-display text-gold-gradient">SPOTLIGHT</h2>
        <p class="text-xs text-neutral-500 uppercase tracking-widest leading-relaxed">
          Classic silhouettes and cutting-edge innovation to build your game from the ground up.
        </p>
      </div>
      <div class="grid grid-cols-4 sm:grid-cols-8 gap-x-4 gap-y-8">
        <div 
          v-for="spot in spotlightItems" 
          :key="spot.name"
          @click="$router.push(spot.link)"
          class="group cursor-pointer flex flex-col items-center"
        >
          <div class="h-20 w-20 flex items-center justify-center bg-neutral-50 overflow-hidden border border-neutral-200 group-hover:border-black transition-all">
            <img :src="spot.image" class="h-full w-full object-cover group-hover:scale-105 transition-transform" />
          </div>
          <p class="mt-2 text-[9px] font-black text-center text-neutral-400 uppercase tracking-wider group-hover:text-black transition-colors leading-tight">
            {{ spot.name }}
          </p>
        </div>
      </div>
    </section>

    <!-- Product Detail Modal (Stark B&W Adidas Style) -->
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
