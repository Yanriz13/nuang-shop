<script setup>
import { ref } from 'vue'
import { Eye, EyeOff, Trash2 } from 'lucide-vue-next'
import CustomTable from '../../components/Table.vue'
import { inquiriesStore } from '../../store/inquiries.js'

const inquiryHeaders = [
  { key: 'name', label: 'PENGIRIM', sortable: true },
  { key: 'subject', label: 'TOPIK', sortable: true },
  { key: 'date', label: 'TANGGAL MASUK', sortable: true },
  { key: 'status', label: 'STATUS', sortable: false }
]

const activeMessage = ref(null)

const toggleStatus = (item) => {
  inquiriesStore.toggleStatus(item.id)
}

const viewMessage = (item) => {
  activeMessage.value = item
  inquiriesStore.setStatusRead(item.id)
}

const deleteInquiry = (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus pesan ini?')) {
    inquiriesStore.delete(id)
    if (activeMessage.value?.id === id) activeMessage.value = null
  }
}
</script>

<template>
  <div class="space-y-6 font-sans pb-12">
    <!-- Header -->
    <div class="border-b border-neutral-200 pb-4">
      <h2 class="text-xs font-black text-black font-display uppercase tracking-widest">MANAGE INQUIRIES</h2>
      <p class="text-[10px] text-neutral-400 uppercase tracking-widest">Daftar kotak pesan masuk dari form kontak pelanggan.</p>
    </div>

    <!-- Table -->
    <CustomTable 
      :headers="inquiryHeaders" 
      :items="inquiriesStore.list"
      :pageSize="5"
      searchPlaceholder="CARI PESAN..."
    >
      <template #row="{ item }">
        <td class="px-6 py-4 font-black text-black max-w-[120px] truncate uppercase tracking-wider">
          {{ item.name }}
        </td>
        <td class="px-6 py-4 text-xs text-neutral-500 max-w-[150px] truncate uppercase tracking-wider">
          {{ item.subject }}
        </td>
        <td class="px-6 py-4 text-xs text-neutral-500 font-mono">
          {{ item.date }}
        </td>
        <td class="px-6 py-4">
          <span 
            class="inline-flex items-center rounded-none px-2 py-0.5 text-[9px] font-black uppercase tracking-widest cursor-pointer"
            :class="item.status === 'Pending' ? 'bg-black text-white' : 'bg-neutral-100 text-neutral-500 border border-neutral-200'"
            @click="toggleStatus(item)"
            title="Klik untuk ubah status baca"
          >
            {{ item.status }}
          </span>
        </td>
        <td class="px-6 py-4 text-right">
          <div class="flex items-center justify-end space-x-1">
            <button 
              @click="viewMessage(item)"
              class="border border-neutral-200 hover:border-black p-1.5 text-black transition-colors"
              title="Lihat Detail Pesan"
            >
              <Eye class="h-4 w-4" />
            </button>
            <button 
              @click="deleteInquiry(item.id)"
              class="border border-neutral-200 hover:bg-red-50 hover:text-red-600 p-1.5 text-neutral-400 transition-colors"
              title="Hapus pesan"
            >
              <Trash2 class="h-4 w-4" />
            </button>
          </div>
        </td>
      </template>
    </CustomTable>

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
