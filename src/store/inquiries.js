import { reactive } from 'vue'

export const inquiriesStore = reactive({
  list: [],
  load() {
    const saved = localStorage.getItem('contact_inquiries')
    if (saved) {
      try {
        this.list = JSON.parse(saved)
      } catch (e) {
        this.list = []
      }
    } else {
      this.list = []
    }
  },
  delete(id) {
    this.list = this.list.filter(item => item.id !== id)
    localStorage.setItem('contact_inquiries', JSON.stringify(this.list))
  },
  toggleStatus(id) {
    const item = this.list.find(item => item.id === id)
    if (item) {
      item.status = item.status === 'Pending' ? 'Read' : 'Pending'
      localStorage.setItem('contact_inquiries', JSON.stringify(this.list))
    }
  },
  setStatusRead(id) {
    const item = this.list.find(item => item.id === id)
    if (item && item.status === 'Pending') {
      item.status = 'Read'
      localStorage.setItem('contact_inquiries', JSON.stringify(this.list))
    }
  }
})

// Initial load
inquiriesStore.load()
