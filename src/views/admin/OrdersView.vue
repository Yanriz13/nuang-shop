<script setup>
import { Truck, CheckCircle } from 'lucide-vue-next'
import CustomTable from '../../components/Table.vue'
import { ordersStore } from '../../store/orders.js'

const orderHeaders = [
  { key: 'id', label: 'ORDER ID', sortable: true },
  { key: 'customer', label: 'PELANGGAN', sortable: true },
  { key: 'item', label: 'ITEM', sortable: false },
  { key: 'total', label: 'TOTAL', sortable: true },
  { key: 'status', label: 'STATUS', sortable: false }
]

const updateStatus = (order) => {
  ordersStore.updateStatus(order.id)
}
</script>

<template>
  <div class="space-y-6 font-sans pb-12">
    <!-- Header -->
    <div class="border-b border-neutral-200 pb-4">
      <h2 class="text-xs font-black text-black font-display uppercase tracking-widest">TRANSAKSI & PENJUALAN</h2>
      <p class="text-[10px] text-neutral-400 uppercase tracking-widest">Daftar transaksi belanja produk dari keranjang belanja.</p>
    </div>

    <!-- Table -->
    <CustomTable 
      :headers="orderHeaders" 
      :items="ordersStore.list"
      :pageSize="5"
      searchPlaceholder="CARI ORDER ID/PELANGGAN..."
    >
      <template #row="{ item }">
        <td class="px-6 py-4 font-mono text-xs font-bold text-neutral-800 uppercase tracking-wider">
          {{ item.id }}
        </td>
        <td class="px-6 py-4 font-black text-black uppercase tracking-wider">
          <div class="space-y-0.5">
            <p class="text-xs">{{ item.customer }}</p>
            <p class="text-[9px] text-neutral-400 font-mono normal-case">{{ item.email }}</p>
          </div>
        </td>
        <td class="px-6 py-4 text-xs text-neutral-600 uppercase tracking-wider max-w-[220px]">
          <div v-for="orderItem in item.items" :key="orderItem.productId" class="space-y-0.5 font-sans">
            <p class="font-bold text-neutral-800">{{ orderItem.name }}</p>
            <p class="text-[9px] text-neutral-400 uppercase tracking-wider">Qty: {{ orderItem.quantity }} | {{ orderItem.color }} | Size: {{ orderItem.size }}</p>
          </div>
        </td>
        <td class="px-6 py-4 text-xs font-bold text-black font-mono">
          Rp {{ item.total.toLocaleString('id-ID') }}
        </td>
        <td class="px-6 py-4">
          <span 
            class="inline-flex items-center rounded-none px-2.5 py-1 text-[8px] font-black uppercase tracking-widest"
            :class="{
              'bg-yellow-100 text-yellow-800': item.status === 'Processing',
              'bg-blue-100 text-blue-800': item.status === 'Shipped',
              'bg-green-100 text-green-800': item.status === 'Delivered'
            }"
          >
            {{ item.status }}
          </span>
        </td>
        <td class="px-6 py-4 text-right">
          <button 
            v-if="item.status !== 'Delivered'"
            @click="updateStatus(item)"
            class="border border-black px-2.5 py-1 text-[9px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all bg-white flex items-center space-x-1 ml-auto"
          >
            <Truck class="h-3 w-3" />
            <span>{{ item.status === 'Processing' ? 'KIRIM' : 'SELESAI' }}</span>
          </button>
          <span class="text-[9px] font-black text-green-600 uppercase tracking-widest flex items-center justify-end space-x-0.5" v-else>
            <CheckCircle class="h-3.5 w-3.5" />
            <span>DITERIMA</span>
          </span>
        </td>
      </template>
    </CustomTable>
  </div>
</template>
