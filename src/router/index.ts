import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  // ÁREA DO CONSUMIDOR (Consumer Layout)
  {
    path: '/',
    component: () => import('../layouts/ConsumerLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('../views/HomeView.vue') },
      {
        path: 'produtos',
        name: 'ProductList',
        component: () => import('../views/ProductListView.vue'),
      },
      {
        path: 'produto/:id',
        name: 'ProductDetail',
        component: () => import('../views/ProductDetailView.vue'),
      },
      {
        path: 'carrinho',
        name: 'Cart',
        component: () => import('../views/CartView.vue'),
      },
      {
        path: 'checkout',
        name: 'Checkout',
        component: () => import('../views/CheckoutView.vue'),
      },
      {
        path: 'favoritos',
        name: 'Favorites',
        component: () => import('../views/FavoritesView.vue'),
      },
      {
        path: 'perfil',
        name: 'Profile',
        component: () => import('../views/ProfileView.vue'),
      },
      {
        path: 'pedidos',
        name: 'Orders',
        component: () => import('../views/OrdersView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    // Sempre scrolla pro top na mudança de rota
    return { top: 0, behavior: 'smooth' }
  }
})

export default router
