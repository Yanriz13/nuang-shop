<script setup>
import { Twitter, Linkedin, Mail, Sparkles } from 'lucide-vue-next'

const props = defineProps({
  member: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="group relative bg-white border border-neutral-200 p-6 hover:border-black transition-all duration-200 flex flex-col justify-between">
    <!-- Star badge for top designers/stylists -->
    <div class="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
      <span class="inline-flex items-center rounded-none bg-black px-2 py-0.5 text-[8px] font-black uppercase tracking-widest text-white">
        <Sparkles class="h-3 w-3 mr-1 text-yellow-400" />
        <span>EXPERT</span>
      </span>
    </div>

    <!-- Visual Profile Circle / Mock Image -->
    <div>
      <div class="flex items-center justify-center">
        <div class="relative h-28 w-28 overflow-hidden rounded-none border border-neutral-200 group-hover:border-black transition-all duration-200 bg-neutral-50 flex items-center justify-center">
          <span class="text-4xl select-none">{{ member.emoji || '👤' }}</span>
        </div>
      </div>

      <!-- Details -->
      <div class="mt-6 text-center">
        <h3 class="font-display text-sm font-black text-black uppercase tracking-widest leading-snug">
          {{ member.name }}
        </h3>
        <p class="text-[9px] font-bold uppercase tracking-widest text-neutral-400 mt-1">
          {{ member.role }}
        </p>
        <p class="mt-3 text-xs text-neutral-500 font-sans leading-relaxed uppercase tracking-wider">
          {{ member.bio }}
        </p>
      </div>
    </div>

    <!-- Social links -->
    <div class="mt-6 flex items-center justify-center space-x-2 border-t border-neutral-100 pt-4">
      <a 
        v-if="member.social.twitter" 
        :href="member.social.twitter" 
        class="border border-neutral-200 hover:border-black p-2 text-black transition-all"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Twitter class="h-4 w-4" />
      </a>
      <a 
        v-if="member.social.linkedin" 
        :href="member.social.linkedin" 
        class="border border-neutral-200 hover:border-black p-2 text-black transition-all"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Linkedin class="h-4 w-4" />
      </a>
      <a 
        v-if="member.social.email" 
        :href="`mailto:${member.social.email}`" 
        class="border border-neutral-200 hover:border-black p-2 text-black transition-all"
      >
        <Mail class="h-4 w-4" />
      </a>
    </div>
  </div>
</template>
