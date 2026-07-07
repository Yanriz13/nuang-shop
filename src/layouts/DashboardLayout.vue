<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Mail, 
  Home, 
  Menu, 
  X,
  User,
  Settings,
  Bell,
  Layers
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()

const isSidebarOpen = ref(false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const menuItems = [
  { name: 'Overview', path: '/admin', icon: LayoutDashboard },
  { name: 'Products Catalog', path: '/admin/products', icon: ShoppingBag },
  { name: 'Inquiries', path: '/admin/inquiries', icon: Mail },
  { name: 'Orders Log', path: '/admin/orders', icon: Layers },
]

const routeNameFormatted = computed(() => {
  const name = route.name || ''
  if (name === 'admin-overview') return 'Overview'
  if (name === 'admin-products') return 'Products'
  if (name === 'admin-inquiries') return 'Inquiries'
  if (name === 'admin-orders') return 'Orders'
  return name.replace('admin-', '')
})
</script>

<template>
  <div class="flex h-screen bg-neutral-50 overflow-hidden font-sans">
    <!-- Desktop Sidebar (always visible on desktop) -->
    <aside class="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-neutral-900 text-white">
      <!-- Sidebar Header -->
      <div class="flex h-16 items-center px-6 border-b border-neutral-800">
        <router-link to="/" class="flex items-center space-x-3 font-display text-xl font-bold tracking-tight">
          <div class="h-8 w-8 overflow-hidden bg-black flex items-center justify-center border border-[#d4af37] shadow-[0_0_5px_rgba(212,175,55,0.2)] shrink-0 relative">
            <img src="/logo.png" class="h-full w-full object-cover" alt="YR Logo" />
          </div>
          <span class="text-white">YR Console</span>
        </router-link>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 space-y-1.5 px-4 py-6">
        <router-link 
          v-for="item in menuItems" 
          :key="item.path"
          :to="item.path"
          class="flex items-center space-x-3 rounded-lg px-4 py-3 text-sm font-medium transition-all"
          :class="route.path === item.path ? 'bg-neutral-800 text-white font-semibold' : 'text-neutral-400 hover:bg-neutral-800/50 hover:text-white'"
        >
          <component :is="item.icon" class="h-4.5 w-4.5 flex-shrink-0" />
          <span>{{ item.name }}</span>
        </router-link>
      </nav>

      <!-- Sidebar Footer -->
      <div class="border-t border-neutral-800 p-4">
        <div class="flex items-center space-x-3">
          <div class="h-9 w-9 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-xs select-none">
            AD
          </div>
          <div>
            <p class="text-xs font-semibold">Admin Panel</p>
            <p class="text-[10px] text-neutral-500">administrator@aurawear.com</p>
          </div>
        </div>
      </div>
    </aside>

    <!-- Mobile Sidebar Drawer -->
    <div 
      v-if="isSidebarOpen" 
      class="fixed inset-0 z-50 md:hidden flex" 
      role="dialog" 
      aria-modal="true"
    >
      <!-- Overlay -->
      <div 
        @click="isSidebarOpen = false" 
        class="fixed inset-0 bg-black/50 backdrop-blur-sm"
      ></div>

      <!-- Drawer Panel -->
      <aside class="relative flex w-64 max-w-xs flex-col bg-neutral-900 text-white animate-slide-in-right">
        <!-- Close Button -->
        <div class="absolute top-4 right-4">
          <button 
            @click="isSidebarOpen = false"
            class="rounded-full p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-white"
          >
            <X class="h-5 w-5" />
          </button>
        </div>

        <!-- Header -->
        <div class="flex h-16 items-center px-6 border-b border-neutral-800">
          <span class="flex items-center space-x-3 font-display text-xl font-bold tracking-tight">
            <div class="h-8 w-8 overflow-hidden bg-black flex items-center justify-center border border-[#d4af37] shadow-[0_0_5px_rgba(212,175,55,0.2)] shrink-0 relative">
              <img src="/logo.png" class="h-full w-full object-cover" alt="YR Logo" />
            </div>
            <span class="text-white">YR Console</span>
          </span>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 space-y-1.5 px-4 py-6">
          <router-link 
            v-for="item in menuItems" 
            :key="item.path"
            :to="item.path"
            @click="isSidebarOpen = false"
            class="flex items-center space-x-3 rounded-lg px-4 py-3 text-sm font-medium transition-all"
            :class="route.path === item.path ? 'bg-neutral-800 text-white font-semibold' : 'text-neutral-400 hover:bg-neutral-800/50 hover:text-white'"
          >
            <component :is="item.icon" class="h-4.5 w-4.5 flex-shrink-0" />
            <span>{{ item.name }}</span>
          </router-link>
        </nav>

        <!-- Footer -->
        <div class="border-t border-neutral-800 p-4">
          <div class="flex items-center space-x-3">
            <div class="h-9 w-9 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div>
              <p class="text-xs font-semibold">Admin Panel</p>
              <p class="text-[10px] text-neutral-500">admin@aurawear.com</p>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <!-- Main Content Area -->
    <div class="flex flex-1 flex-col overflow-hidden md:pl-64">
      <!-- Top header bar -->
      <header class="flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-4 md:px-6">
        <div class="flex items-center space-x-3">
          <!-- Mobile sidebar toggle -->
          <button 
            @click="toggleSidebar" 
            class="rounded-full p-1.5 text-neutral-600 hover:bg-neutral-100 hover:text-black md:hidden transition-colors"
          >
            <Menu class="h-5.5 w-5.5" />
          </button>
          <h1 class="text-sm font-semibold text-neutral-900 capitalize md:text-base font-display">
            {{ routeNameFormatted }} Console
          </h1>
        </div>

        <div class="flex items-center space-x-4">
          <!-- Quick icons -->
          <button class="relative rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-black transition-colors">
            <Bell class="h-4.5 w-4.5" />
            <span class="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-purple-600 ring-2 ring-white"></span>
          </button>
          <div class="h-8 w-px bg-neutral-200"></div>
          <div class="flex items-center space-x-2 text-xs font-semibold text-neutral-700">
            <span class="hidden sm:inline">Admin User</span>
            <div class="h-7 w-7 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold font-display select-none">
              A
            </div>
          </div>
        </div>
      </header>

      <!-- Panel Content scrollable wrapper -->
      <main class="flex-1 overflow-y-auto bg-neutral-50/50 p-4 md:p-6 lg:p-8">
        <div class="mx-auto max-w-7xl">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>
