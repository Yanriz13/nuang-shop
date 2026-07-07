<script setup>
import { ref } from 'vue'
import { Plus, Edit3, Trash2, X } from 'lucide-vue-next'
import CustomTable from '../../components/Table.vue'
import { productsStore } from '../../store/products.js'

// Reusable Table Configurations
const productHeaders = [
  { key: 'name', label: 'NAMA PRODUK', sortable: true },
  { key: 'category', label: 'KATEGORI', sortable: true },
  { key: 'price', label: 'HARGA', sortable: true },
  { key: 'badge', label: 'LABEL', sortable: false }
]

// Modal & Form States
const isAddModalOpen = ref(false)
const isEditModalOpen = ref(false)

const productForm = ref({
  id: null,
  name: '',
  price: 0,
  category: 'Hoodies',
  gender: 'Men',
  badge: '',
  description: '',
  sizes: 'S,M,L,XL',
  imageUrl: ''
})

// Product actions
const openAddModal = () => {
  productForm.value = {
    id: null,
    name: '',
    price: 299000,
    category: 'Hoodies',
    gender: 'Men',
    badge: 'NEW',
    description: 'Minimalist activewear designed for lifestyle comfort.',
    sizes: 'S,M,L,XL',
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600'
  }
  isAddModalOpen.value = true
}

const submitAddProduct = () => {
  if (!productForm.value.name || !productForm.value.price) {
    alert('Harap isi Nama dan Harga produk!')
    return
  }

  const sizesArray = productForm.value.sizes.split(',').map(s => s.trim())
  
  const newProduct = {
    name: productForm.value.name,
    price: Number(productForm.value.price),
    category: productForm.value.category,
    gender: productForm.value.gender,
    badge: productForm.value.badge || null,
    description: productForm.value.description,
    sizes: sizesArray,
    emoji: productForm.value.category === 'Shoes' ? '👟' : '👕',
    colors: [
      { name: 'Default Color', value: '#000000', image: productForm.value.imageUrl }
    ]
  }

  productsStore.add(newProduct)
  isAddModalOpen.value = false
  alert('Produk berhasil ditambahkan ke katalog!')
}

const openEditModal = (product) => {
  productForm.value = {
    id: product.id,
    name: product.name,
    price: product.price,
    category: product.category,
    gender: product.gender,
    badge: product.badge || '',
    description: product.description,
    sizes: product.sizes ? product.sizes.join(',') : 'S,M,L,XL',
    imageUrl: product.colors && product.colors.length > 0 ? product.colors[0].image : ''
  }
  isEditModalOpen.value = true
}

const submitEditProduct = () => {
  const sizesArray = productForm.value.sizes.split(',').map(s => s.trim())
  
  const updated = {
    id: productForm.value.id,
    name: productForm.value.name,
    price: Number(productForm.value.price),
    category: productForm.value.category,
    gender: productForm.value.gender,
    badge: productForm.value.badge || null,
    description: productForm.value.description,
    sizes: sizesArray,
    emoji: productForm.value.category === 'Shoes' ? '👟' : '👕',
    colors: [
      { name: 'Varian Warna', value: '#000000', image: productForm.value.imageUrl }
    ]
  }

  productsStore.update(updated)
  isEditModalOpen.value = false
  alert('Produk berhasil diperbarui!')
}

const deleteProduct = (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus produk ini dari katalog?')) {
    productsStore.delete(id)
    alert('Produk berhasil dihapus!')
  }
}
</script>

<template>
  <div class="space-y-6 font-sans pb-12">
    <!-- Header -->
    <div class="flex items-center justify-between border-b border-neutral-200 pb-4">
      <div>
        <h2 class="text-xs font-black text-black font-display uppercase tracking-widest">MANAGE CATALOG</h2>
        <p class="text-[10px] text-neutral-400 uppercase tracking-widest">Tambah, ubah, atau hapus koleksi produk pakaian Anda.</p>
      </div>
      <button 
        @click="openAddModal"
        class="adidas-btn-black flex items-center space-x-1.5 py-2.5 px-4"
      >
        <Plus class="h-4 w-4" />
        <span>TAMBAH PRODUK</span>
      </button>
    </div>

    <!-- Product Table -->
    <CustomTable 
      :headers="productHeaders" 
      :items="productsStore.list"
      :pageSize="5"
      searchPlaceholder="CARI PRODUK..."
    >
      <template #row="{ item }">
        <td class="px-6 py-4 font-black text-black max-w-[150px] truncate uppercase tracking-wider">
          <div class="flex items-center space-x-2">
            <div class="h-10 w-8 bg-neutral-100 border border-neutral-200 overflow-hidden shrink-0 flex items-center justify-center">
              <img v-if="item.colors && item.colors.length > 0" :src="item.colors[0].image" class="h-full w-full object-cover" />
              <span v-else>{{ item.emoji }}</span>
            </div>
            <span>{{ item.name }}</span>
          </div>
        </td>
        <td class="px-6 py-4 text-xs text-neutral-500 uppercase tracking-wider">
          {{ item.category }} / {{ item.gender }}
        </td>
        <td class="px-6 py-4 text-xs font-bold text-neutral-800 font-mono">
          Rp {{ item.price.toLocaleString('id-ID') }}
        </td>
        <td class="px-6 py-4">
          <span 
            class="inline-flex items-center rounded-none bg-neutral-100 border border-neutral-200 px-2 py-0.5 text-[8px] font-black uppercase tracking-widest text-neutral-500"
            v-if="item.badge"
          >
            {{ item.badge }}
          </span>
          <span class="text-neutral-300 font-mono text-[9px]" v-else>-</span>
        </td>
        <td class="px-6 py-4 text-right">
          <div class="flex items-center justify-end space-x-1">
            <button 
              @click="openEditModal(item)"
              class="border border-neutral-200 hover:border-black p-1.5 text-black transition-colors"
              title="Edit Produk"
            >
              <Edit3 class="h-4 w-4" />
            </button>
            <button 
              @click="deleteProduct(item.id)"
              class="border border-neutral-200 hover:bg-red-50 hover:text-red-600 p-1.5 text-neutral-400 transition-colors"
              title="Hapus Produk"
            >
              <Trash2 class="h-4 w-4" />
            </button>
          </div>
        </td>
      </template>
    </CustomTable>

    <!-- Product Add Modal -->
    <div 
      v-if="isAddModalOpen" 
      class="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div class="flex min-h-screen items-center justify-center px-4 py-8 text-center sm:block sm:p-0">
        <div @click="isAddModalOpen = false" class="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"></div>
        <span class="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">&#8203;</span>

        <div class="inline-block transform overflow-hidden rounded-none border border-black bg-white text-left align-bottom shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle animate-fade-in-up">
          <div class="p-6">
            <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h3 class="text-xs font-black text-black uppercase tracking-widest font-display">TAMBAH PRODUK BARU</h3>
              <button @click="isAddModalOpen = false" class="text-neutral-400 hover:text-black">
                <X class="h-4.5 w-4.5" />
              </button>
            </div>

            <form @submit.prevent="submitAddProduct" class="mt-4 space-y-4 text-xs uppercase tracking-wider">
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">NAMA PRODUK</label>
                  <input type="text" v-model="productForm.name" required class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black uppercase tracking-wide" />
                </div>
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">HARGA (RP)</label>
                  <input type="number" v-model="productForm.price" required class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black font-mono font-bold" />
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">KATEGORI</label>
                  <select v-model="productForm.category" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black">
                    <option value="Shoes">SHOES</option>
                    <option value="Hoodies">HOODIES</option>
                    <option value="T-Shirts">T-SHIRTS</option>
                    <option value="Pants">PANTS</option>
                    <option value="Outerwear">OUTERWEAR</option>
                    <option value="Accessories">ACCESSORIES</option>
                  </select>
                </div>
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">GENDER / TARGET</label>
                  <select v-model="productForm.gender" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black">
                    <option value="Men">MEN</option>
                    <option value="Women">WOMEN</option>
                    <option value="Accessories">UNISEX / ACCESSORIES</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">LABEL BADGE (OPSIONAL)</label>
                  <input type="text" v-model="productForm.badge" placeholder="Contoh: BEST SELLER" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black uppercase" />
                </div>
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">UKURAN (PISAHKAN KOMA)</label>
                  <input type="text" v-model="productForm.sizes" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black uppercase font-mono" />
                </div>
              </div>

              <div class="space-y-1">
                <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">URL GAMBAR UTAMA (UNSPLASH)</label>
                <input type="text" v-model="productForm.imageUrl" required class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black font-mono normal-case" />
              </div>

              <div class="space-y-1">
                <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">DESKRIPSI PRODUK</label>
                <textarea v-model="productForm.description" rows="3" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black uppercase normal-case resize-none"></textarea>
              </div>

              <div class="flex justify-end space-x-2 pt-4 border-t border-neutral-100">
                <button type="button" @click="isAddModalOpen = false" class="border border-neutral-200 hover:border-black px-4 py-2 font-black uppercase text-[10px]">BATAL</button>
                <button type="submit" class="adidas-btn-black px-6 py-2">SIMPAN PRODUK</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- Product Edit Modal -->
    <div 
      v-if="isEditModalOpen" 
      class="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div class="flex min-h-screen items-center justify-center px-4 py-8 text-center sm:block sm:p-0">
        <div @click="isEditModalOpen = false" class="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"></div>
        <span class="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">&#8203;</span>

        <div class="inline-block transform overflow-hidden rounded-none border border-black bg-white text-left align-bottom shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle animate-fade-in-up">
          <div class="p-6">
            <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h3 class="text-xs font-black text-black uppercase tracking-widest font-display">UBAH RINCIAN PRODUK</h3>
              <button @click="isEditModalOpen = false" class="text-neutral-400 hover:text-black">
                <X class="h-4.5 w-4.5" />
              </button>
            </div>

            <form @submit.prevent="submitEditProduct" class="mt-4 space-y-4 text-xs uppercase tracking-wider">
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">NAMA PRODUK</label>
                  <input type="text" v-model="productForm.name" required class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black uppercase tracking-wide" />
                </div>
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">HARGA (RP)</label>
                  <input type="number" v-model="productForm.price" required class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black font-mono font-bold" />
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">KATEGORI</label>
                  <select v-model="productForm.category" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black">
                    <option value="Shoes">SHOES</option>
                    <option value="Hoodies">HOODIES</option>
                    <option value="T-Shirts">T-SHIRTS</option>
                    <option value="Pants">PANTS</option>
                    <option value="Outerwear">OUTERWEAR</option>
                    <option value="Accessories">ACCESSORIES</option>
                  </select>
                </div>
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">GENDER / TARGET</label>
                  <select v-model="productForm.gender" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black">
                    <option value="Men">MEN</option>
                    <option value="Women">WOMEN</option>
                    <option value="Accessories">UNISEX / ACCESSORIES</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">LABEL BADGE</label>
                  <input type="text" v-model="productForm.badge" placeholder="Contoh: BEST SELLER" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black uppercase" />
                </div>
                <div class="space-y-1">
                  <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">UKURAN (PISAHKAN KOMA)</label>
                  <input type="text" v-model="productForm.sizes" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black uppercase font-mono" />
                </div>
              </div>

              <div class="space-y-1">
                <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">URL GAMBAR UTAMA (UNSPLASH)</label>
                <input type="text" v-model="productForm.imageUrl" required class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black font-mono normal-case" />
              </div>

              <div class="space-y-1">
                <label class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">DESKRIPSI PRODUK</label>
                <textarea v-model="productForm.description" rows="3" class="w-full border border-neutral-200 bg-white py-2 px-3 outline-none focus:border-black normal-case resize-none"></textarea>
              </div>

              <div class="flex justify-end space-x-2 pt-4 border-t border-neutral-100">
                <button type="button" @click="isEditModalOpen = false" class="border border-neutral-200 hover:border-black px-4 py-2 font-black uppercase text-[10px]">BATAL</button>
                <button type="submit" class="adidas-btn-black px-6 py-2">PERBARUI PRODUK</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
