<script setup>
import { ref as vueRef } from 'vue'
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-vue-next'

const form = vueRef({
  name: '',
  email: '',
  subject: 'General Inquiry',
  message: ''
})

const isSubmitting = vueRef(false)
const showSuccess = vueRef(false)

const submitForm = () => {
  isSubmitting.value = true
  
  const newMessage = {
    id: Date.now(),
    name: form.value.name,
    email: form.value.email,
    subject: form.value.subject,
    message: form.value.message,
    date: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    status: 'Pending'
  }

  const existing = JSON.parse(localStorage.getItem('contact_inquiries') || '[]')
  existing.unshift(newMessage)
  localStorage.setItem('contact_inquiries', JSON.stringify(existing))

  setTimeout(() => {
    isSubmitting.value = false
    showSuccess.value = true
    
    form.value = {
      name: '',
      email: '',
      subject: 'General Inquiry',
      message: ''
    }

    setTimeout(() => {
      showSuccess.value = false
    }, 5000)
  }, 1000)
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
    <!-- Header -->
    <div class="border-b border-neutral-200 pb-6">
      <h1 class="text-2xl font-black text-black font-display uppercase tracking-tight">HUBUNGI KAMI</h1>
      <p class="mt-1 text-xs text-neutral-400 uppercase tracking-widest">
        Have questions about sizing, collaborations, or custom fit adjustments? Get in touch with our team.
      </p>
    </div>

    <!-- Layout Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <!-- Contact details -->
      <div class="lg:col-span-4 space-y-8">
        <div>
          <h2 class="text-sm font-black text-black font-display uppercase tracking-widest">STUDIO YR INDONESIA</h2>
          <p class="text-xs text-neutral-400 uppercase tracking-wider mt-1">Kunjungi showroom kami atau kirim pesan langsung.</p>
        </div>

        <div class="space-y-6">
          <div class="flex items-start space-x-4 border-b border-neutral-100 pb-4">
            <div class="flex h-10 w-10 items-center justify-center border border-neutral-200 bg-white text-black shrink-0">
              <MapPin class="h-5 w-5" />
            </div>
            <div>
              <h3 class="text-xs font-black text-black uppercase tracking-widest">ALAMAT STUDIO</h3>
              <p class="mt-1 text-[11px] text-neutral-500 leading-relaxed uppercase tracking-wider">
                Jl. Cihampelas No. 124A, Bandung, <br />
                Jawa Barat, Indonesia 40131
              </p>
            </div>
          </div>

          <div class="flex items-start space-x-4 border-b border-neutral-100 pb-4">
            <div class="flex h-10 w-10 items-center justify-center border border-neutral-200 bg-white text-black shrink-0">
              <Phone class="h-5 w-5" />
            </div>
            <div>
              <h3 class="text-xs font-black text-black uppercase tracking-widest">PANGGILAN LANGSUNG</h3>
              <p class="mt-1 text-[11px] text-neutral-500 leading-relaxed uppercase tracking-wider">
                +62 (22) 5050-9900<br />
                Senin - Jumat, 09:00 - 18:00 WIB
              </p>
            </div>
          </div>

          <div class="flex items-start space-x-4 pb-4">
            <div class="flex h-10 w-10 items-center justify-center border border-neutral-200 bg-white text-black shrink-0">
              <Mail class="h-5 w-5" />
            </div>
            <div>
              <h3 class="text-xs font-black text-black uppercase tracking-widest">KONTAK EMAIL</h3>
              <p class="mt-1 text-[11px] text-neutral-500 leading-relaxed uppercase tracking-wider">
                stylist@yrstyle.com<br />
                business@yrstyle.com
              </p>
            </div>
          </div>
        </div>

        <!-- Mock Map Section (Stark Adidas style) -->
        <div class="border border-neutral-200 bg-black text-white p-6 flex flex-col items-center justify-center text-center relative h-56">
          <div class="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div class="relative space-y-2">
            <div class="inline-flex h-9 w-9 items-center justify-center bg-white text-black">
              <MapPin class="h-4.5 w-4.5 text-black" />
            </div>
            <h4 class="text-xs font-black uppercase tracking-widest">LOKASI INTERAKTIF (MOCK)</h4>
            <p class="text-[9px] text-neutral-500 font-mono">6°53'44.2"S 107°36'14.6"E</p>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              class="inline-block mt-2 text-[10px] font-bold text-white underline underline-offset-4 uppercase tracking-widest"
            >
              Buka Google Maps
            </a>
          </div>
        </div>
      </div>

      <!-- Contact form -->
      <div class="lg:col-span-8 bg-white border border-neutral-200 p-6 sm:p-8 rounded-none">
        <h2 class="text-sm font-black text-black font-display uppercase tracking-widest border-b border-neutral-200 pb-4">
          KIRIM PESAN
        </h2>

        <!-- Success Alert -->
        <div 
          v-if="showSuccess"
          class="mt-6 flex items-center space-x-3 bg-neutral-900 text-white border border-black p-4 text-xs tracking-wider uppercase animate-fade-in-up"
        >
          <CheckCircle2 class="h-5 w-5 text-white flex-shrink-0" />
          <div>
            <span class="font-black">Pesan terkirim!</span> Pesan Anda berhasil disimpan. Buka 
            <router-link to="/dashboard" class="font-black underline ml-1">Console Dashboard</router-link> 
            untuk melihatnya secara langsung.
          </div>
        </div>

        <form @submit.prevent="submitForm" class="mt-6 space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <!-- Name Input -->
            <div class="space-y-1.5">
              <label for="name" class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">NAMA LENGKAP</label>
              <input 
                id="name"
                type="text" 
                v-model="form.name" 
                required
                placeholder="NAMA ANDA"
                class="w-full rounded-none border border-neutral-200 bg-white py-3 px-4 text-xs tracking-wider outline-none focus:border-black transition-all uppercase"
              />
            </div>
            
            <!-- Email Input -->
            <div class="space-y-1.5">
              <label for="email" class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">ALAMAT EMAIL</label>
              <input 
                id="email"
                type="email" 
                v-model="form.email" 
                required
                placeholder="EMAIL@DOMAIN.COM"
                class="w-full rounded-none border border-neutral-200 bg-white py-3 px-4 text-xs tracking-wider outline-none focus:border-black transition-all uppercase"
              />
            </div>
          </div>

          <!-- Subject Selection -->
          <div class="space-y-1.5">
            <label for="subject" class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">TOPIK PERTANYAAN</label>
            <select 
              id="subject"
              v-model="form.subject"
              class="w-full rounded-none border border-neutral-200 bg-white py-3 px-4 text-xs tracking-wider outline-none focus:border-black transition-all"
            >
              <option value="General Inquiry">PERTANYAAN UMUM</option>
              <option value="Sizing Support">PANDUAN UKURAN / SIZING</option>
              <option value="Custom Order / Fit">PESANAN KHUSUS / CUSTOM</option>
              <option value="Collaboration">KOLABORASI BISNIS</option>
            </select>
          </div>

          <!-- Message Input -->
          <div class="space-y-1.5">
            <label for="message" class="text-[9px] font-black text-neutral-400 uppercase tracking-widest">ISI PESAN</label>
            <textarea 
              id="message"
              v-model="form.message" 
              required
              rows="5"
              placeholder="TULISKAN PESAN ANDA..."
              class="w-full rounded-none border border-neutral-200 bg-white py-3 px-4 text-xs tracking-wider outline-none focus:border-black transition-all resize-none uppercase"
            ></textarea>
          </div>

          <!-- Submit Button -->
          <div class="flex justify-end">
            <button 
              type="submit" 
              :disabled="isSubmitting"
              class="adidas-btn-black px-8 py-3"
            >
              <Send class="h-4 w-4 mr-2" />
              <span>{{ isSubmitting ? 'MENGIRIM...' : 'KIRIM PESAN' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
