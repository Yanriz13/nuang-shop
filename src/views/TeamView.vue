<script setup>
import { ref, computed } from 'vue'
import { Search } from 'lucide-vue-next'
import TeamCard from '../components/TeamCard.vue'

const team = [
  {
    id: 1,
    name: 'Aria Permana',
    role: 'Founder & Creative Director',
    emoji: '🤵',
    bio: 'Wielding over a decade of design experience, Aria founded YR Style with the vision to strip fashion back to its core: materials, cuts, and ethics.',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      email: 'aria@yrstyle.com'
    }
  },
  {
    id: 2,
    name: 'Siti Rahma',
    role: 'Head Stylist & Visuals',
    emoji: '👩‍🎨',
    bio: 'Siti curates the colors, mood boards, and lookbooks of YR Style. She blends standard minimalist apparel with contemporary modular utility.',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      email: 'siti@yrstyle.com'
    }
  },
  {
    id: 3,
    name: 'Marcus Chen',
    role: 'Senior Apparel Designer',
    emoji: '👨‍🎨',
    bio: 'Graduating from London College of Fashion, Marcus crafts the exact geometries of our garments, focusing on ergonomic shoulder seams and boxy silhouettes.',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      email: 'marcus@yrstyle.com'
    }
  },
  {
    id: 4,
    name: 'Dewi Lestari',
    role: 'Lead Sourcing & Ethics Officer',
    emoji: '👩‍💼',
    bio: 'Dewi inspects yarn weights, visits farming networks in Java, and verifies fair wages. She keeps YR Style 100% transparent and carbon-neutral.',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      email: 'dewi@yrstyle.com'
    }
  }
]

const searchQuery = ref('')

const filteredTeam = computed(() => {
  if (searchQuery.value.trim() === '') return team
  const q = searchQuery.value.toLowerCase()
  return team.filter(m => 
    m.name.toLowerCase().includes(q) || 
    m.role.toLowerCase().includes(q)
  )
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
    <!-- Header -->
    <div class="border-b border-neutral-200 pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <h1 class="text-2xl font-black text-black font-display uppercase tracking-tight">TIM KREATIF KAMI</h1>
        <p class="mt-1 text-xs text-neutral-400 uppercase tracking-widest">
          The minds, creatives, and logisticians bringing premium minimalist apparel from Java to your wardrobe.
        </p>
      </div>

      <!-- Search Input -->
      <div class="relative w-full md:w-64">
        <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Search class="h-4 w-4 text-neutral-400" />
        </div>
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Cari tim..." 
          class="w-full rounded-none border border-neutral-200 bg-white py-2.5 pl-9 pr-4 text-xs tracking-wider outline-none focus:border-black transition-colors uppercase"
        />
      </div>
    </div>

    <!-- Team Cards Grid -->
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 animate-fade-in-up">
      <TeamCard 
        v-for="member in filteredTeam" 
        :key="member.id" 
        :member="member" 
      />
    </div>

    <!-- Empty State -->
    <div v-if="filteredTeam.length === 0" class="flex flex-col items-center justify-center space-y-4 text-center py-16">
      <div class="rounded-none border border-black p-5 text-neutral-400">
        <Search class="h-8 w-8 text-black" />
      </div>
      <div>
        <h3 class="text-xs font-black tracking-wider text-black uppercase">TIM TIDAK DITEMUKAN</h3>
        <p class="mt-1 text-xs text-neutral-500">Kami tidak dapat menemukan anggota tim yang cocok dengan kata pencarian Anda.</p>
      </div>
      <button 
        @click="searchQuery = ''"
        class="text-xs font-black text-black underline underline-offset-4 uppercase tracking-widest"
      >
        Hapus pencarian
      </button>
    </div>
  </div>
</template>
