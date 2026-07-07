import { reactive } from 'vue'

const defaultOrders = [
  { 
    id: 'YR-2026-001', 
    customer: 'Yanuar Rizki', 
    email: 'yanuar@example.com', 
    items: [
      { productId: 19, name: 'YR Signature Hoodie - Black', color: 'Luxury Black', size: 'L', price: 999000, quantity: 1, category: 'Hoodies', reviewed: false }
    ], 
    total: 999000, 
    date: '06 Jul 2026', 
    status: 'Processing' 
  },
  { 
    id: 'YR-2026-002', 
    customer: 'Sarah Connor', 
    email: 'sarah@example.com', 
    items: [
      { productId: 32, name: 'YR Tech Mesh Runner - Black', color: 'Luxury Black', size: '42', price: 1499000, quantity: 1, category: 'Shoes', reviewed: false }
    ], 
    total: 1499000, 
    date: '05 Jul 2026', 
    status: 'Shipped' 
  },
  { 
    id: 'YR-2026-003', 
    customer: 'Budi Santoso', 
    email: 'budi@example.com', 
    items: [
      { productId: 10, name: 'YR Signature Gold Polo', color: 'Luxury Black', size: 'M', price: 799000, quantity: 1, category: 'T-Shirts', reviewed: true }
    ], 
    total: 799000, 
    date: '04 Jul 2026', 
    status: 'Delivered' 
  }
]

export const ordersStore = reactive({
  list: [],
  load() {
    const saved = localStorage.getItem('aura_orders')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Ensure all orders in localStorage have the new structured items array
        const hasStructuredItems = parsed.length === 0 || Array.isArray(parsed[0].items)
        if (!hasStructuredItems) {
          this.list = [...defaultOrders]
          localStorage.setItem('aura_orders', JSON.stringify(this.list))
        } else {
          this.list = parsed
        }
      } catch (e) {
        this.list = [...defaultOrders]
      }
    } else {
      this.list = [...defaultOrders]
      localStorage.setItem('aura_orders', JSON.stringify(this.list))
    }
  },
  addOrder(customerName, customerEmail, cartItems, totalAmount) {
    const newOrder = {
      id: `YR-2026-00${this.list.length + 1}`,
      customer: customerName,
      email: customerEmail,
      items: cartItems.map(item => ({
        productId: item.id,
        name: item.name,
        emoji: item.emoji,
        color: item.selectedColor,
        size: item.selectedSize,
        price: item.price,
        quantity: item.quantity,
        category: item.category,
        reviewed: false
      })),
      total: totalAmount,
      date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Processing'
    }
    this.list.unshift(newOrder) // Put latest order at top
    localStorage.setItem('aura_orders', JSON.stringify(this.list))
    return newOrder
  },
  confirmDelivered(id) {
    const order = this.list.find(o => o.id === id)
    if (order) {
      order.status = 'Delivered'
      localStorage.setItem('aura_orders', JSON.stringify(this.list))
    }
  },
  markItemAsReviewed(orderId, productId) {
    const order = this.list.find(o => o.id === orderId)
    if (order) {
      const orderItem = order.items.find(item => item.productId === productId)
      if (orderItem) {
        orderItem.reviewed = true
        localStorage.setItem('aura_orders', JSON.stringify(this.list))
      }
    }
  },
  updateStatus(id) {
    const order = this.list.find(o => o.id === id)
    if (order) {
      if (order.status === 'Processing') {
        order.status = 'Shipped'
      } else if (order.status === 'Shipped') {
        order.status = 'Delivered'
      }
      localStorage.setItem('aura_orders', JSON.stringify(this.list))
    }
  }
})

// Initial load
ordersStore.load()
