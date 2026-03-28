import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { User } from '../model/user.model'
import { Product } from '../model/product.model'

export interface OrderItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  date: string
  total: number
  status: 'PENDENTE' | 'PAGO' | 'ENVIADO' | 'ENTREGUE'
  items: OrderItem[]
}

export const useUserStore = defineStore('userStore', () => {
  const currentUser = ref<User | null>(new User(1, 'João Silva', 'joao@email.com', 'CLIENTE'))
  const favorites = ref<Product[]>([])
  const orders = ref<Order[]>([])

  const isLoggedIn = computed(() => currentUser.value !== null)

  function toggleFavorite(product: Product) {
    const index = favorites.value.findIndex((p) => p.id === product.id)
    if (index >= 0) {
      favorites.value.splice(index, 1)
    } else {
      favorites.value.push(product)
    }
  }

  function isFavorite(productId: number | string): boolean {
    return favorites.value.some((p) => p.id === productId)
  }

  function addOrder(order: Order) {
    orders.value.unshift(order)
  }

  function login() {
    currentUser.value = new User(1, 'João Silva', 'joao@email.com', 'CLIENTE')
  }

  function logout() {
    currentUser.value = null
    favorites.value = []
    orders.value = []
  }

  return {
    currentUser,
    favorites,
    orders,
    isLoggedIn,
    toggleFavorite,
    isFavorite,
    addOrder,
    login,
    logout,
  }
})
