import { reactive } from 'vue'

export const alertStore = reactive({
  isOpen: false,
  type: 'success', // 'success' | 'delete' | 'payment'
  title: '',
  message: '',
  show(title, message, type = 'success') {
    this.title = title
    this.message = message
    this.type = type
    this.isOpen = true
    
    // Automatically close after 3 seconds
    setTimeout(() => {
      this.close()
    }, 2500)
  },
  close() {
    this.isOpen = false
  }
})
