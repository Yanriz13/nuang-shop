import { reactive, computed } from 'vue'

export const cart = reactive({
  items: [],
})

export const cartCount = computed(() => {
  return cart.items.reduce((total, item) => total + item.quantity, 0)
})

export const cartTotal = computed(() => {
  return cart.items.reduce((total, item) => total + (item.price * item.quantity), 0)
})

export const addToCart = (product, selectedColor = null, selectedSize = null) => {
  const color = selectedColor || (product.colors && product.colors[0]?.name) || 'Default'
  const size = selectedSize || (product.sizes && product.sizes[0]) || 'M'
  const cartItemId = `${product.id}-${color}-${size}`
  
  const existing = cart.items.find(item => item.cartItemId === cartItemId)
  if (existing) {
    existing.quantity++
  } else {
    cart.items.push({ 
      ...product, 
      cartItemId, 
      selectedColor: color, 
      selectedSize: size, 
      quantity: 1 
    })
  }
  localStorage.setItem('cart_items', JSON.stringify(cart.items))
}

export const updateQuantity = (cartItemId, qty) => {
  const item = cart.items.find(item => item.cartItemId === cartItemId)
  if (item) {
    item.quantity = Math.max(1, qty)
    localStorage.setItem('cart_items', JSON.stringify(cart.items))
  }
}

export const removeFromCart = (cartItemId) => {
  const index = cart.items.findIndex(item => item.cartItemId === cartItemId)
  if (index > -1) {
    cart.items.splice(index, 1)
    localStorage.setItem('cart_items', JSON.stringify(cart.items))
  }
}

export const clearCart = () => {
  cart.items = []
  localStorage.setItem('cart_items', JSON.stringify(cart.items))
}

// Load cart from localStorage
const savedCart = localStorage.getItem('cart_items')
if (savedCart) {
  try {
    cart.items = JSON.parse(savedCart)
  } catch (e) {
    cart.items = []
  }
}
