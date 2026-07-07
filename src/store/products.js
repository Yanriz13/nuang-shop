import { reactive } from 'vue'

const defaultProducts = [
  {
    id: 10,
    name: 'YR Signature Gold Polo',
    price: 799000,
    category: 'T-Shirts',
    gender: 'Men',
    rating: 5.0,
    reviews: 48,
    badge: 'SIGNATURE',
    emoji: '👕',
    description: 'Crafted with premium double-knit combed pique cotton, this signature polo features delicate gold piping along the collar and cuffs, embellished with the iconic YR monogram.',
    details: ['100% Combed Pique Cotton', '240 GSM Luxury Weight', 'Embroidered YR Gold Monogram', 'Gold-Trimmed Accents'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Luxury Black', value: '#0A0A0A', image: '/products/yr-polo-black.jpg' }
    ]
  },
  {
    id: 30,
    name: 'YR Leather Sneakers - Black',
    price: 1299000,
    category: 'Shoes',
    gender: 'Men',
    rating: 4.9,
    reviews: 64,
    badge: 'NEW COLLECTION',
    emoji: '👟',
    description: 'Handcrafted luxury leather sneakers featuring pure calfskin, premium gold YR monogram embossing, and a durable vulcanized cupsole.',
    details: ['100% Calfskin Leather', 'Embossed Gold Logo', 'Vulcanized Rubber Sole'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Luxury Black', value: '#0A0A0A', image: '/products/yr-shoe-leather-black.jpg' }
    ]
  },
  {
    id: 31,
    name: 'YR Leather Sneakers - White',
    price: 1299000,
    category: 'Shoes',
    gender: 'Men',
    rating: 4.9,
    reviews: 58,
    badge: 'NEW COLLECTION',
    emoji: '👟',
    description: 'Pristine white calfskin leather sneakers with custom gold YR emblem detailing and refined finish.',
    details: ['100% Calfskin Leather', 'Embossed Gold Logo', 'Vulcanized Rubber Sole'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Pristine White', value: '#FFFFFF', image: '/products/yr-shoe-leather-white.jpg' }
    ]
  },
  {
    id: 32,
    name: 'YR Tech Mesh Runner - Black',
    price: 1499000,
    category: 'Shoes',
    gender: 'Men',
    rating: 4.8,
    reviews: 79,
    badge: 'ATHLUXE',
    emoji: '👟',
    description: 'Ultra-lightweight mesh running shoes designed for ultimate lifestyle comfort, featuring gold piping trims and YR gold branding.',
    details: ['Breathable Mesh Upper', 'Cushioned Boost Midsole', 'Gold Monogram Emblem'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Luxury Black', value: '#0A0A0A', image: '/products/yr-shoe-sport-black.jpg' }
    ]
  },
  {
    id: 33,
    name: 'YR Tech Mesh Runner - Beige',
    price: 1499000,
    category: 'Shoes',
    gender: 'Men',
    rating: 4.9,
    reviews: 43,
    badge: 'ATHLUXE',
    emoji: '👟',
    description: 'Beige lightweight athletic shoes engineered with custom support, gold accent details, and breathable mesh.',
    details: ['Breathable Mesh Upper', 'Cushioned Boost Midsole', 'Gold Monogram Emblem'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Alabaster Beige', value: '#FAF8F5', image: '/products/yr-shoe-sport-beige.jpg' }
    ]
  },
  {
    id: 37,
    name: 'YR Elegant Casual Outfit Set',
    price: 1899000,
    category: 'T-Shirts',
    gender: 'Men',
    rating: 5.0,
    reviews: 32,
    badge: 'CURATED LOOK',
    emoji: '👕',
    description: 'A complete curated look featuring the organic cotton gold emblem tee, paired with premium matching tailored trousers, sneakers, and accessories.',
    details: ['Gold Emblem Tee', 'Tailored Pants', 'Calfskin Sneakers', 'Complete Look Price'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Curated Styling', value: '#c5a059', image: '/products/yr-outfit-tees.jpg' }
    ]
  },
  {
    id: 38,
    name: 'YR Varsity Jacket Outfit Set',
    price: 3499000,
    category: 'Outerwear',
    gender: 'Men',
    rating: 5.0,
    reviews: 51,
    badge: 'CURATED LOOK',
    emoji: '🧥',
    description: 'The absolute statement outfit. Features the gold-accented YR Varsity Jacket, premium black jeans, leather sneakers, and custom cap.',
    details: ['YR Varsity Jacket', 'Calfskin Sneakers', 'Black Jeans', 'Premium Cap Included'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Curated Styling', value: '#c5a059', image: '/products/yr-outfit-jackets.jpg' }
    ]
  },
  {
    id: 39,
    name: 'YR Sartorial Oxford Outfit Set',
    price: 2999000,
    category: 'Outerwear',
    gender: 'Men',
    rating: 4.9,
    reviews: 26,
    badge: 'CURATED LOOK',
    emoji: '👔',
    description: 'Sharp tailored look styling our Oxford button-down shirt with light khaki trousers, watch, and premium leather shoes.',
    details: ['Oxford Button-Down', 'Khaki Trousers', 'Leather Shoes', 'Watch & Accessories'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Curated Styling', value: '#c5a059', image: '/products/yr-outfit-shirts.jpg' }
    ]
  },
  {
    id: 34,
    name: 'YR Luxury Tees Capsule (Set of 4)',
    price: 1299000,
    category: 'T-Shirts',
    gender: 'Men',
    rating: 4.9,
    reviews: 87,
    badge: 'COLLECTION SET',
    emoji: '👕',
    description: 'A bundle set of our four signature YR organic cotton tees (Black, White, Beige, and Back-Monogram Black) for the ultimate luxury rotation.',
    details: ['4 Organic Cotton Tees', 'Signature Gold Embroidery', 'Exclusive Gift Box'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Collection Pack', value: '#c5a059', image: '/products/yr-collection-tees.jpg' }
    ]
  },
  {
    id: 35,
    name: 'YR Luxury Jackets Capsule (Set of 3)',
    price: 2899000,
    category: 'Outerwear',
    gender: 'Men',
    rating: 5.0,
    reviews: 42,
    badge: 'COLLECTION SET',
    emoji: '🧥',
    description: 'The complete YR outerwear rotation. Includes the luxury Bomber, Varsity Jacket, and Gold-Line Track Jacket.',
    details: ['Satin Bomber Jacket', 'Varsity Jacket', 'Gold-Line Track Jacket'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Collection Pack', value: '#c5a059', image: '/products/yr-collection-jackets.jpg' }
    ]
  },
  {
    id: 36,
    name: 'YR Tailored Oxford Shirts (Set of 4)',
    price: 2499000,
    category: 'Outerwear',
    gender: 'Men',
    rating: 4.8,
    reviews: 35,
    badge: 'COLLECTION SET',
    emoji: '👔',
    description: 'A collection of four premium tailored Oxford shirts (Black, White, Beige, Dark Charcoal) with YR embroidered detailing.',
    details: ['4 Tailored Oxford Shirts', 'Embroidered Gold Chest Logo', 'Gift Wrapping'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Collection Pack', value: '#c5a059', image: '/products/yr-collection-shirts.jpg' }
    ]
  },
  {
    id: 12,
    name: 'YR Gold-Zip Premium Polo',
    price: 849000,
    category: 'T-Shirts',
    gender: 'Men',
    rating: 4.9,
    reviews: 67,
    badge: 'NEW ARRIVAL',
    emoji: '👕',
    description: 'An elevated polo design replacing traditional buttons with a custom gold zipper closure, detailed with gold collar piping.',
    details: ['Premium Cotton Pique', 'Gold Metallic Zipper', 'Delicate Collar Piping'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Luxury Black', value: '#0A0A0A', image: '/products/yr-polo-zip.jpg' }
    ]
  },
  {
    id: 19,
    name: 'YR Signature Hoodie - Black',
    price: 999000,
    category: 'Hoodies',
    gender: 'Men',
    rating: 5.0,
    reviews: 145,
    badge: 'BEST SELLER',
    emoji: '🧥',
    description: 'French Terry hoodie featuring double-lined hood, gold-tipped custom drawstrings, and a gold YR chest embroidery.',
    details: ['100% French Terry Cotton', '450 GSM Heavy fleece', 'Gold-Tipped Drawstrings'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Luxury Black', value: '#0A0A0A', image: '/products/yr-hoodie-black.jpg' }
    ]
  },
  {
    id: 21,
    name: 'YR Luxe Bomber Jacket',
    price: 1499000,
    category: 'Outerwear',
    gender: 'Men',
    rating: 4.9,
    reviews: 38,
    badge: 'LIMITED EDITION',
    emoji: '🧥',
    description: 'A classic bomber silhouette updated with luxury water-resistant satin lining, custom gold zipper, and gold YR crest.',
    details: ['Water-Resistant Satin Shell', 'Custom Gold Zipper Pull', 'Ribbed Collar & Cuffs'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Luxury Black', value: '#0A0A0A', image: '/products/yr-bomber-black.jpg' }
    ]
  }
]

// Mock Comments & Ratings Database for Shopee-style reviews
const mockComments = {
  5: [
    'Sangat puas! Bahannya tebal dan halus, detail monogram YR-nya kelihatan mewah sekali.',
    'Kualitas jahitan bintang lima. Sangat nyaman dipakai seharian. Worth the price!',
    'Produk original kelas atas. Pengemasan sangat aman dan cepat sampai. Sukses selalu!',
    'Gak heran sih harganya segini, kualitas bahan dan detail bordir emasnya memang juara.',
    'Ukuran pas sesuai panduan. Jatuhnya pas di badan dan kelihatan sangat elegan.'
  ],
  4: [
    'Bagus banget, bahannya adem dan nyaman. Hanya saja pengiriman agak lambat sehari.',
    'Desainnya keren dan minimalis. Sangat elegan untuk dipakai ke acara santai maupun formal.',
    'Kualitas kain sangat baik, tebal. Sedikit kaku saat pertama dipakai tapi setelah dicuci langsung lemas dan lembut.',
    'Sangat menyukai aksen emas pinstripe-nya. Pas banget dipadukan dengan celana kasual.'
  ],
  3: [
    'Kualitas standar butik, tapi bahannya agak cepat kusut.',
    'Desainnya bagus tapi ukurannya sedikit lebih besar dari kaos standar saya.',
    'Jahitan rapi, hanya saja warna aslinya sedikit lebih gelap dibanding foto.'
  ],
  2: [
    'Bahannya terlalu tebal untuk dipakai di cuaca panas siang hari.',
    'Ukurannya kekecilan untuk saya yang biasa pakai size L, harusnya upsize.'
  ],
  1: [
    'Jahitannya ada yang lepas sedikit di bagian kerah, kecewa sekali dengan quality controlnya.',
    'Pengiriman lambat sekali, butuh waktu 5 hari sampai ke alamat saya.'
  ]
}

const reviewImagesByCategory = {
  'Shoes': [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=300',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=300'
  ],
  'T-Shirts': [
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=300',
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=300'
  ],
  'Hoodies': [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=300',
    'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=300'
  ],
  'Outerwear': [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=300',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=300'
  ],
  'Accessories': [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=300',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=300'
  ]
}

const defaultReviewImages = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=300',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300',
  'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=300'
]

const generateMockReviews = (productId, category) => {
  const reviews = []
  const usernames = ['budi.s', 'clara_putri', 'yanuar.r', 'dian.style', 'hendra_w', 'anita_sari', 'rahma_y', 'johan_d', 'widya.pratiwi', 'bima_p']
  const dates = ['2026-07-05', '2026-07-04', '2026-07-02', '2026-06-28', '2026-06-25', '2026-06-18', '2026-06-12', '2026-06-05']
  
  // Make 6 mock reviews per product to cover ratings
  const ratings = [5, 5, 4, 3, 2, 1]
  ratings.forEach((rating, idx) => {
    const list = mockComments[rating]
    const comment = list[(productId + idx) % list.length]
    
    // Add mock review media (images/videos)
    const images = []
    let video = null
    
    const categoryImages = reviewImagesByCategory[category] || defaultReviewImages
    
    if (rating >= 4 && (productId + idx) % 2 === 0) {
      images.push(categoryImages[(productId + idx) % categoryImages.length])
      if ((productId + idx) % 3 === 0) {
        images.push(categoryImages[(productId + idx + 1) % categoryImages.length])
      }
    }
    
    // 5-star reviews with odd product ID + index sum get a delivery unboxing video
    if (rating === 5 && (productId + idx) % 2 !== 0) {
      video = 'https://assets.mixkit.co/videos/preview/mixkit-opening-a-cardboard-package-delivered-to-home-43407-large.mp4'
    }

    reviews.push({
      id: idx + 1,
      username: usernames[(productId + idx) % usernames.length],
      rating,
      comment,
      date: dates[(productId + idx) % dates.length],
      images,
      video
    })
  })
  return reviews
}

export const productsStore = reactive({
  list: [],
  load() {
    const saved = localStorage.getItem('aura_products')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Ensure new YR HD luxury range is loaded by checking if id 30 (shoes) is present
        const hasShoes = parsed.some(p => p.id === 30)
        let rawList = []
        if (!hasShoes) {
          rawList = [...defaultProducts]
        } else {
          rawList = parsed
        }
        
        // Ensure each item has reviewsList force-regenerated with media
        this.list = rawList.map(p => ({
          ...p,
          reviewsList: generateMockReviews(p.id, p.category)
        }))
        localStorage.setItem('aura_products', JSON.stringify(this.list))
      } catch (e) {
        this.list = defaultProducts.map(p => ({
          ...p,
          reviewsList: generateMockReviews(p.id, p.category)
        }))
      }
    } else {
      this.list = defaultProducts.map(p => ({
        ...p,
        reviewsList: generateMockReviews(p.id, p.category)
      }))
      localStorage.setItem('aura_products', JSON.stringify(this.list))
    }
  },
  add(product) {
    const newProduct = {
      ...product,
      id: Date.now(),
      rating: 5.0,
      reviews: 6,
      reviewsList: generateMockReviews(product.id || Date.now(), product.category),
      colors: product.colors || [
        { name: 'Default', value: '#000000', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600' }
      ]
    }
    this.list.push(newProduct)
    localStorage.setItem('aura_products', JSON.stringify(this.list))
  },
  update(updatedProduct) {
    const index = this.list.findIndex(p => p.id === updatedProduct.id)
    if (index > -1) {
      this.list[index] = { 
        ...updatedProduct,
        reviewsList: generateMockReviews(updatedProduct.id, updatedProduct.category)
      }
      localStorage.setItem('aura_products', JSON.stringify(this.list))
    }
  },
  delete(id) {
    this.list = this.list.filter(p => p.id !== id)
    localStorage.setItem('aura_products', JSON.stringify(this.list))
  },
  addReview(productId, review) {
    const product = this.list.find(p => p.id === Number(productId))
    if (product) {
      if (!product.reviewsList) {
        product.reviewsList = []
      }
      // Add review with unique ID at the beginning of the list
      review.id = product.reviewsList.length + 1
      product.reviewsList.unshift(review)
      
      // Update statistics
      product.reviews = product.reviewsList.length
      const totalStars = product.reviewsList.reduce((sum, r) => sum + r.rating, 0)
      product.rating = Number((totalStars / product.reviews).toFixed(1))
      
      localStorage.setItem('aura_products', JSON.stringify(this.list))
    }
  }
})

// Initial auto-load
productsStore.load()
