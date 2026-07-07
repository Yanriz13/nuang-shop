<script setup>
import { ref, computed } from 'vue'
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Search } from 'lucide-vue-next'

const props = defineProps({
  headers: {
    type: Array,
    required: true
  },
  items: {
    type: Array,
    required: true
  },
  searchPlaceholder: {
    type: String,
    default: 'CARI DATA...'
  },
  pageSize: {
    type: Number,
    default: 5
  }
})

const searchQuery = ref('')
const sortKey = ref('')
const sortOrder = ref('asc')
const currentPage = ref(1)

const filteredItems = computed(() => {
  let result = [...props.items]

  if (searchQuery.value.trim() !== '') {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(item => {
      return Object.values(item).some(val => 
        String(val).toLowerCase().includes(q)
      )
    })
  }

  if (sortKey.value) {
    result.sort((a, b) => {
      let valA = a[sortKey.value]
      let valB = b[sortKey.value]

      if (typeof valA === 'string') valA = valA.toLowerCase()
      if (typeof valB === 'string') valB = valB.toLowerCase()

      if (valA < valB) return sortOrder.value === 'asc' ? -1 : 1
      if (valA > valB) return sortOrder.value === 'asc' ? 1 : -1
      return 0
    })
  }

  return result
})

const totalPages = computed(() => {
  return Math.ceil(filteredItems.value.length / props.pageSize) || 1
})

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * props.pageSize
  const end = start + props.pageSize
  return filteredItems.value.slice(start, end)
})

const handleSearch = () => {
  currentPage.value = 1
}

const sortBy = (key, sortable) => {
  if (!sortable) return
  if (sortKey.value === key) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortOrder.value = 'asc'
  }
  currentPage.value = 1
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}
</script>

<template>
  <div class="w-full space-y-4">
    <!-- Top Filter Bar (Adidas styled) -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div class="relative max-w-sm flex-1">
        <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Search class="h-4 w-4 text-neutral-400" />
        </div>
        <input 
          type="text" 
          v-model="searchQuery" 
          @input="handleSearch"
          :placeholder="searchPlaceholder"
          class="w-full rounded-none border border-neutral-200 bg-white py-2 pl-9 pr-4 text-xs uppercase tracking-wider outline-none focus:border-black transition-colors"
        />
      </div>
      <div class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">
        MENAMPILKAN {{ filteredItems.length === 0 ? 0 : (currentPage - 1) * pageSize + 1 }} - {{ Math.min(currentPage * pageSize, filteredItems.length) }} DARI {{ filteredItems.length }} DATA
      </div>
    </div>

    <!-- Table Container (Adidas styled) -->
    <div class="overflow-x-auto rounded-none border border-neutral-200 bg-white shadow-none">
      <table class="w-full border-collapse text-left text-xs text-neutral-600">
        <thead class="bg-neutral-50 border-b border-neutral-200 text-[10px] font-black uppercase tracking-widest text-black">
          <tr>
            <th 
              v-for="header in headers" 
              :key="header.key"
              @click="sortBy(header.key, header.sortable)"
              :class="[
                'px-6 py-4 font-black select-none border-r border-neutral-100 last:border-0',
                header.sortable ? 'cursor-pointer hover:bg-neutral-100 transition-colors' : ''
              ]"
            >
              <div class="flex items-center space-x-1">
                <span>{{ header.label }}</span>
                <span v-if="header.sortable && sortKey === header.key" class="text-black">
                  <ChevronUp v-if="sortOrder === 'asc'" class="h-3.5 w-3.5" />
                  <ChevronDown v-else class="h-3.5 w-3.5" />
                </span>
                <span v-else-if="header.sortable" class="text-neutral-300">
                  <ChevronUp class="h-3.5 w-3.5" />
                </span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-neutral-200 font-medium">
          <tr v-if="paginatedItems.length === 0">
            <td :colspan="headers.length" class="px-6 py-10 text-center text-xs text-neutral-400 uppercase tracking-widest">
              TIDAK ADA DATA DITEMUKAN.
            </td>
          </tr>
          <tr 
            v-for="(item, index) in paginatedItems" 
            :key="index"
            class="hover:bg-neutral-50/50 transition-colors border-b border-neutral-100 last:border-0"
          >
            <slot name="row" :item="item">
              <td 
                v-for="header in headers" 
                :key="header.key" 
                class="px-6 py-4 max-w-xs truncate border-r border-neutral-100 last:border-0"
              >
                {{ item[header.key] }}
              </td>
            </slot>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination Footer -->
    <div v-if="totalPages > 1" class="flex items-center justify-between border-t border-neutral-200 pt-4">
      <button 
        @click="prevPage" 
        :disabled="currentPage === 1"
        class="inline-flex items-center space-x-1 rounded-none border border-neutral-200 bg-white px-3 py-2 text-[10px] font-black text-black hover:border-black disabled:opacity-40 disabled:hover:border-neutral-200 transition-colors uppercase tracking-widest"
      >
        <ChevronLeft class="h-4 w-4" />
        <span>SEBELUMNYA</span>
      </button>
      <div class="flex items-center space-x-1">
        <button
          v-for="page in totalPages"
          :key="page"
          @click="currentPage = page"
          class="h-8 w-8 rounded-none text-xs font-black transition-colors"
          :class="currentPage === page ? 'bg-black text-white' : 'border border-neutral-200 bg-white text-black hover:border-black'"
        >
          {{ page }}
        </button>
      </div>
      <button 
        @click="nextPage" 
        :disabled="currentPage === totalPages"
        class="inline-flex items-center space-x-1 rounded-none border border-neutral-200 bg-white px-3 py-2 text-[10px] font-black text-black hover:border-black disabled:opacity-40 disabled:hover:border-neutral-200 transition-colors uppercase tracking-widest"
      >
        <span>SELANJUTNYA</span>
        <ChevronRight class="h-4 w-4" />
      </button>
    </div>
  </div>
</template>
