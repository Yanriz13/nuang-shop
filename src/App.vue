<script setup>
import { alertStore } from './store/alert.js'
import { X } from 'lucide-vue-next'
</script>

<template>
  <div>
    <!-- Route Views -->
    <router-view />

    <!-- Vue-Native Custom SweetAlert Overlay (Black & White Elegant Theme) -->
    <div 
      v-if="alertStore.isOpen" 
      class="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none"
      @click="alertStore.close()"
    >
      <!-- Alert Dialog Box -->
      <div 
        class="bg-white border border-black p-8 max-w-sm w-full text-center space-y-6 shadow-2xl relative animate-fade-in-up"
        @click.stop
      >
        <!-- Close Button -->
        <button 
          @click="alertStore.close()" 
          class="absolute top-3 right-3 text-neutral-400 hover:text-black transition-colors cursor-pointer"
        >
          <X class="h-4 w-4" />
        </button>

        <!-- Animated SVG Icon Area -->
        <div class="flex items-center justify-center">
          
          <!-- Type: Success Cart -->
          <svg 
            v-if="alertStore.type === 'success'" 
            class="h-16 w-16 text-black" 
            viewBox="0 0 52 52"
          >
            <circle class="success-circle" cx="26" cy="26" r="25" fill="none" stroke="currentColor" stroke-width="2"/>
            <path class="success-check" fill="none" stroke="currentColor" stroke-width="3" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
          </svg>

          <!-- Type: Delete Cart Item -->
          <svg 
            v-else-if="alertStore.type === 'delete'" 
            class="h-16 w-16 text-black trash-animation" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/>
          </svg>

          <!-- Type: Checkout Success -->
          <svg 
            v-else-if="alertStore.type === 'payment'" 
            class="h-16 w-16 text-black" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path class="shield-path" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path class="success-check" fill="none" stroke="currentColor" stroke-width="2" d="m9 11 2 2 4-4"/>
          </svg>

        </div>

        <!-- Alert Texts -->
        <div class="space-y-2">
          <h3 class="font-display font-black text-base uppercase tracking-widest text-black">
            {{ alertStore.title }}
          </h3>
          <p class="text-xs text-neutral-500 uppercase tracking-wider leading-relaxed font-sans font-medium">
            {{ alertStore.message }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
/* Animated SVG Keyframes */
.success-circle {
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-miterlimit: 10;
  animation: strokeKey 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
}

.success-check {
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  animation: strokeKey 0.4s cubic-bezier(0.65, 0, 0.45, 1) 0.5s forwards;
}

.shield-path {
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  animation: strokeKey 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
}

.trash-animation {
  transform-origin: bottom center;
  animation: shakeKey 0.6s ease-in-out forwards;
}

@keyframes strokeKey {
  100% {
    stroke-dashoffset: 0;
  }
}

@keyframes shakeKey {
  0%, 100% { transform: scale(1) rotate(0deg); }
  20%, 60% { transform: scale(1.1) rotate(-8deg); }
  40%, 80% { transform: scale(1.1) rotate(8deg); }
}
</style>
