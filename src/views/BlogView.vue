<script setup>
import { ref, computed } from 'vue'
import { 
  ChevronLeft, 
  ChevronRight, 
  Layers, 
  Video, 
  Volume2, 
  VolumeX, 
  X, 
  Grid,
  Check
} from 'lucide-vue-next'
import { blogStore } from '../store/blog.js'

// Categories
const categories = ['ALL', 'EXHIBITION', 'PROMO', 'COLLECTION']
const selectedCategory = ref('ALL')

// Filtered posts based on category selection
const filteredPosts = computed(() => {
  if (selectedCategory.value === 'ALL') {
    return blogStore.posts
  }
  return blogStore.posts.filter(p => p.category.toUpperCase() === selectedCategory.value)
})

// Modal & Active post state
const activePost = ref(null)
const isModalOpen = ref(false)
const activeCarouselIndex = ref(0)
const isMuted = ref(true)

// Open post modal
const openPost = (post) => {
  activePost.value = post
  activeCarouselIndex.value = 0
  isModalOpen.value = true
}

// Close post modal
const closePost = () => {
  isModalOpen.value = false
  activePost.value = null
}

// Carousel controls
const nextSlide = (max) => {
  if (activeCarouselIndex.value < max - 1) {
    activeCarouselIndex.value++
  } else {
    activeCarouselIndex.value = 0
  }
}

const prevSlide = (max) => {
  if (activeCarouselIndex.value > 0) {
    activeCarouselIndex.value--
  } else {
    activeCarouselIndex.value = max - 1
  }
}

// Mute toggle
const toggleMute = () => {
  isMuted.value = !isMuted.value
}
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12 font-sans text-black">
    <!-- Instagram Profile Header (Cleaned) -->
    <header class="flex flex-col sm:flex-row items-center sm:items-start gap-8 border-b border-neutral-200 pb-12">
      <!-- Profile Picture with Gold Gradient Ring -->
      <div class="relative shrink-0">
        <div class="h-28 w-28 rounded-full p-[3px] bg-gradient-to-tr from-[#d4af37] via-neutral-900 to-[#d4af37]">
          <div class="h-full w-full rounded-full bg-white p-[2px]">
            <img 
              src="/logo.png" 
              class="h-full w-full rounded-full object-cover bg-black" 
              alt="YR Profile" 
            />
          </div>
        </div>
      </div>

      <!-- Profile Info (No Followers/Following Stats) -->
      <div class="flex-grow space-y-4 text-center sm:text-left pt-2">
        <!-- Row 1: Username & Verification -->
        <div class="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3">
          <h1 class="text-xl font-bold tracking-tight lowercase">yr.style</h1>
          <!-- Verified Badge -->
          <span class="inline-flex items-center justify-center h-4.5 w-4.5 rounded-full bg-[#d4af37] text-black">
            <Check class="h-3 w-3 stroke-[4]" />
          </span>
          <span class="bg-neutral-100 text-neutral-800 text-[10px] font-black uppercase tracking-widest px-3 py-1 border border-neutral-200">
            OFFICIAL JOURNAL
          </span>
        </div>

        <!-- Row 2: Bio Description -->
        <div class="space-y-1 text-xs text-neutral-500 uppercase tracking-widest leading-relaxed">
          <p class="font-black text-black text-xs font-display">YR STYLE & SARTORIAL</p>
          <p>Style. Comfort. Identity.</p>
          <p class="font-light text-[10px] text-neutral-400">Luxury fashion curation, exclusive collections, and visual exhibition logs.</p>
        </div>
      </div>
    </header>

    <!-- Category Tabs Navigation -->
    <div class="flex items-center justify-center space-x-8 border-b border-neutral-100 pb-3">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="selectedCategory = cat"
        class="relative py-2 text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer font-display flex items-center gap-1.5"
        :class="selectedCategory === cat ? 'text-black' : 'text-neutral-400 hover:text-black'"
      >
        <Grid v-if="cat === 'ALL'" class="h-3 w-3" />
        <span>{{ cat }}</span>
        <!-- Active Line -->
        <span 
          v-if="selectedCategory === cat" 
          class="absolute bottom-[-3px] left-0 w-full h-[1.5px] bg-black"
        ></span>
      </button>
    </div>

    <!-- Instagram Grid Layout -->
    <div class="grid grid-cols-3 gap-1 sm:gap-6">
      <div 
        v-for="post in filteredPosts" 
        :key="post.id"
        @click="openPost(post)"
        class="group relative aspect-square bg-neutral-900 border border-neutral-200 overflow-hidden cursor-pointer shadow-sm"
      >
        <!-- Thumbnail Media -->
        <div class="h-full w-full">
          <img 
            :src="post.type === 'video' ? post.coverImage : post.mediaList[0]" 
            class="h-full w-full object-cover group-hover:scale-103 transition-transform duration-500" 
            :alt="post.title" 
          />
        </div>

        <!-- Media Indicators (Top Right Corner) -->
        <div class="absolute top-3 right-3 text-white bg-black/40 p-1.5 rounded-full backdrop-blur-sm pointer-events-none">
          <Video v-if="post.type === 'video'" class="h-3.5 w-3.5" />
          <Layers v-else-if="post.type === 'carousel'" class="h-3.5 w-3.5" />
        </div>

        <!-- Overlay on Hover (Clean View Details Text) -->
        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200">
          <span class="text-[10px] font-black tracking-widest uppercase border border-white px-3 py-1.5 bg-white/10 backdrop-blur-sm text-white">
            LIHAT DETAIL
          </span>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredPosts.length === 0" class="flex flex-col items-center justify-center space-y-4 text-center py-20">
      <div class="rounded-none border border-neutral-200 p-5 text-neutral-400">
        <Grid class="h-8 w-8 text-black" />
      </div>
      <div>
        <h3 class="text-xs font-black tracking-wider text-black uppercase">POSTINGAN BELUM ADA</h3>
        <p class="mt-1 text-xs text-neutral-400 font-sans">Koleksi untuk kategori ini belum dipublikasikan.</p>
      </div>
    </div>

    <!-- Instagram-Style Modal Overlay -->
    <div 
      v-if="isModalOpen && activePost" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-text"
      @click.self="closePost"
    >
      <!-- Modal Box -->
      <div class="relative bg-white w-full max-w-4xl h-[90vh] sm:h-[80vh] flex flex-col md:flex-row border border-neutral-800 shadow-2xl overflow-hidden animate-fade-in-up">
        <!-- Close Button (Mobile/Tablet helper top right) -->
        <button 
          @click="closePost" 
          class="absolute top-4 right-4 z-10 text-neutral-400 hover:text-white bg-black/50 p-2 rounded-full block md:hidden cursor-pointer"
        >
          <X class="h-5 w-5" />
        </button>

        <!-- Left Panel: Media Section -->
        <div class="w-full md:w-[60%] h-[45%] md:h-full bg-black relative flex items-center justify-center border-b md:border-b-0 md:border-r border-neutral-200">
          
          <!-- Video Player -->
          <template v-if="activePost.type === 'video'">
            <video 
              :src="activePost.videoUrl" 
              class="h-full w-full object-cover" 
              autoplay 
              loop 
              :muted="isMuted"
              playsinline
            ></video>
            
            <!-- Video Mute Toggle -->
            <button 
              @click="toggleMute"
              class="absolute bottom-4 right-4 text-white bg-black/60 p-2 rounded-full hover:bg-black transition-colors cursor-pointer"
            >
              <VolumeX v-if="isMuted" class="h-4 w-4" />
              <Volume2 v-else class="h-4 w-4" />
            </button>
          </template>

          <!-- Image Carousel -->
          <template v-else-if="activePost.type === 'carousel'">
            <div class="h-full w-full relative">
              <img 
                :src="activePost.mediaList[activeCarouselIndex]" 
                class="h-full w-full object-cover" 
                :alt="activePost.title" 
              />
              
              <!-- Carousel Navigation Buttons -->
              <button 
                @click="prevSlide(activePost.mediaList.length)"
                class="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/55 p-1.5 rounded-full hover:bg-black cursor-pointer"
              >
                <ChevronLeft class="h-5 w-5" />
              </button>
              
              <button 
                @click="nextSlide(activePost.mediaList.length)"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/55 p-1.5 rounded-full hover:bg-black cursor-pointer"
              >
                <ChevronRight class="h-5 w-5" />
              </button>

              <!-- Indicators Dots -->
              <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                <span 
                  v-for="(img, idx) in activePost.mediaList" 
                  :key="idx"
                  class="h-1.5 w-1.5 rounded-full transition-colors"
                  :class="idx === activeCarouselIndex ? 'bg-white' : 'bg-white/40'"
                ></span>
              </div>
            </div>
          </template>
        </div>

        <!-- Right Panel: Caption and Explanation Sidepanel (No Comments / No Likes) -->
        <div class="w-full md:w-[40%] h-[55%] md:h-full flex flex-col justify-between bg-white text-black">
          <!-- Profile Header -->
          <div class="flex items-center justify-between p-4 border-b border-neutral-100">
            <div class="flex items-center space-x-3">
              <div class="h-8 w-8 rounded-full border border-neutral-200 p-[1.5px]">
                <img src="/logo.png" class="h-full w-full rounded-full object-cover bg-black" />
              </div>
              <div class="text-xs uppercase font-sans tracking-widest font-black flex items-center gap-1">
                <span>yr.style</span>
                <span class="h-3 w-3 rounded-full bg-[#d4af37] text-black flex items-center justify-center p-[1px]">
                  <Check class="h-2 w-2 stroke-[5]" />
                </span>
              </div>
            </div>
            <!-- Category Badge -->
            <span class="text-[8px] font-black uppercase text-[#d4af37] border border-[#d4af37]/40 px-2 py-0.5 tracking-widest">
              {{ activePost.category }}
            </span>
          </div>

          <!-- Main Scrollable Explanation Area -->
          <div class="flex-grow p-5 overflow-y-auto space-y-4 text-xs scrollbar-thin">
            <h2 class="font-display font-black text-sm uppercase tracking-wide text-black leading-snug">
              {{ activePost.title }}
            </h2>
            <div class="text-neutral-700 leading-relaxed uppercase tracking-wider font-sans whitespace-pre-wrap select-text selection:bg-[#d4af37] selection:text-black">
              {{ activePost.content }}
            </div>
          </div>

          <!-- Footer Section (Only Date) -->
          <div class="p-4 border-t border-neutral-100 bg-neutral-50/50">
            <p class="text-[9px] font-bold text-neutral-400 uppercase tracking-widest font-sans">
              {{ activePost.date }}
            </p>
          </div>
        </div>
      </div>

      <!-- Desktop Close Button (Floating Top Right) -->
      <button 
        @click="closePost" 
        class="absolute top-6 right-6 text-white hover:text-[#d4af37] transition-colors hidden md:block cursor-pointer"
      >
        <X class="h-8 w-8" />
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Disable horizontal scrolls default */
::-webkit-scrollbar {
  width: 4px;
}
::-webkit-scrollbar-thumb {
  background: #e5e5e5;
  border-radius: 2px;
}
::-webkit-scrollbar-thumb:hover {
  background: #d4af37;
}
</style>
