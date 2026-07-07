<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Calendar, Clock, User, ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { blogStore } from '../store/blog.js'

const route = useRoute()
const router = useRouter()

// Get active post ID from route params
const postId = computed(() => Number(route.params.id))

// Find the post
const post = computed(() => {
  return blogStore.posts.find(p => p.id === postId.value)
})

// Recommendations: get other 3 posts
const otherPosts = computed(() => {
  return blogStore.posts.filter(p => p.id !== postId.value).slice(0, 3)
})

// Back action
const goBack = () => {
  router.push('/blog')
}
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-12 font-sans select-text">
    <!-- Back Button -->
    <div class="animate-fade-in-up">
      <button 
        @click="goBack" 
        class="inline-flex items-center space-x-2 text-xs font-bold tracking-widest text-neutral-400 hover:text-[#d4af37] transition-colors uppercase font-display cursor-pointer"
      >
        <ArrowLeft class="h-4 w-4" />
        <span>KEMBALI KE EDITORIAL</span>
      </button>
    </div>

    <!-- Article Content -->
    <article v-if="post" class="space-y-10 animate-fade-in-up">
      <!-- Title & Header Block -->
      <div class="text-center space-y-4 max-w-3xl mx-auto">
        <span class="inline-block bg-[#d4af37] text-black text-[9px] font-black uppercase tracking-widest px-3 py-1 font-sans">
          {{ post.category }}
        </span>
        <h1 class="text-2xl sm:text-4xl font-black font-display text-black uppercase tracking-wider leading-tight">
          {{ post.title }}
        </h1>
        
        <!-- Meta Info -->
        <div class="flex items-center justify-center space-x-4 text-[9px] font-bold text-neutral-400 uppercase tracking-widest font-sans pt-2">
          <span class="flex items-center">
            <Calendar class="h-3.5 w-3.5 mr-1" />
            <span>{{ post.date }}</span>
          </span>
          <span class="h-3 w-px bg-neutral-200"></span>
          <span class="flex items-center">
            <Clock class="h-3.5 w-3.5 mr-1" />
            <span>{{ post.readTime }}</span>
          </span>
          <span class="h-3 w-px bg-neutral-200"></span>
          <span class="flex items-center">
            <User class="h-3.5 w-3.5 mr-1" />
            <span>BY {{ post.author }}</span>
          </span>
        </div>
      </div>

      <!-- Image Banner -->
      <div class="w-full overflow-hidden border border-[#d4af37]/20 relative bg-neutral-900 shadow-[0_15px_40px_rgba(0,0,0,0.12)]">
        <div class="aspect-video w-full">
          <img :src="post.image" class="h-full w-full object-cover" :alt="post.title" />
        </div>
      </div>

      <!-- Body Content -->
      <div class="max-w-2xl mx-auto space-y-6 pt-4">
        <!-- Styled Lead Excerpt -->
        <p class="text-sm font-medium text-neutral-500 uppercase tracking-wider leading-relaxed border-l-2 border-[#d4af37] pl-4 italic">
          "{{ post.excerpt }}"
        </p>

        <!-- Main text -->
        <div class="text-sm sm:text-base text-neutral-800 leading-relaxed font-sans uppercase tracking-wide whitespace-pre-wrap selection:bg-[#d4af37] selection:text-black">
          {{ post.content }}
        </div>
      </div>
    </article>

    <!-- Error State -->
    <div v-else class="text-center py-20 space-y-4">
      <h2 class="text-xl font-black font-display text-black">ARTIKEL TIDAK DITEMUKAN</h2>
      <button @click="goBack" class="adidas-btn-black px-6 py-2">KEMBALI</button>
    </div>

    <!-- Recommendations Section (Other articles to read) -->
    <div class="border-t border-neutral-200 pt-16 space-y-8">
      <h3 class="text-lg font-black font-display text-black uppercase tracking-widest text-gold-gradient text-center md:text-left">
        BACA EDITORIAL LAINNYA
      </h3>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <router-link 
          v-for="other in otherPosts" 
          :key="other.id"
          :to="`/blog/${other.id}`"
          class="group flex flex-col justify-between border border-neutral-200/60 hover:border-[#d4af37] p-5 bg-white transition-all duration-300 hover:shadow-[0_12px_24px_rgba(212,175,55,0.06)]"
        >
          <div class="space-y-4">
            <!-- Thumbnail image -->
            <div class="h-40 w-full overflow-hidden border border-neutral-200/50 relative bg-neutral-900">
              <img :src="other.image" class="h-full w-full object-cover group-hover:scale-103 transition-transform duration-500" :alt="other.title" />
            </div>
            
            <span class="inline-block text-[8px] font-black uppercase text-[#d4af37] tracking-widest font-sans">
              {{ other.category }}
            </span>
            <h4 class="font-display text-xs font-black text-black group-hover:text-[#d4af37] leading-snug uppercase tracking-wide transition-colors line-clamp-2">
              {{ other.title }}
            </h4>
            <p class="text-[10px] text-neutral-400 line-clamp-2 font-sans uppercase tracking-wider font-light">
              {{ other.excerpt }}
            </p>
          </div>

          <div class="mt-6 pt-3 border-t border-neutral-100 flex items-center justify-between text-[8px] font-bold text-neutral-400 uppercase tracking-widest font-sans">
            <span>BY {{ other.author }}</span>
            <span class="text-black group-hover:text-[#d4af37] flex items-center">
              READ <ArrowRight class="h-3 w-3 ml-1" />
            </span>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>
