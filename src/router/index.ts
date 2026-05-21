import { createRouter, createWebHistory } from 'vue-router'

// Views - Public Routes (Static Import)
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import CatalogView from '@/views/CatalogView.vue'
import ProductDetailView from '@/views/ProductDetail.vue'
import PaymentSuccessView from '@/views/PaymentSuccessView.vue'

// Views - Auth Routes (Static Import)
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'

// Views - Private Routes (Static Import)
// Dipindahkan ke atas agar navigasi middleware beforeEach tidak stuck/membeku
import CartView from '@/views/CartView.vue'
import CheckoutView from '@/views/CheckoutView.vue'
import OrderHistoryView from '@/views/OrderHistoryView.vue'
import ProfileView from '@/views/ProfileView.vue'

// Auth Store
import { useAuthStore } from '@/stores/auth'

/**
 * Routes Configuration
 */
const routes = [
  /**
   * HOME
   */
  {
    path: '/',
    name: 'home',
    component: HomeView
  },

  /**
   * ABOUT
   */
  {
    path: '/about',
    name: 'about',
    component: AboutView
  },

  /**
   * CATALOG
   */
  {
    path: '/katalog',
    name: 'katalog',
    component: CatalogView
  },

  /**
   * PRODUCT DETAIL
   */
  {
    path: '/product/:id',
    name: 'product-detail',
    component: ProductDetailView,
  },

  /**
   * LOGIN
   */
  {
    path: '/signin',
    name: 'signin',
    component: LoginView
  },

  /**
   * REGISTER
   */
  {
    path: '/signup',
    name: 'signup',
    component: RegisterView
  },

  /**
   * CART (PRIVATE)
   */
  {
    path: '/cart',
    name: 'cart',
    component: CartView,
    meta: {
      requiresAuth: true
    }
  },

  /**
   * PAYMENT SUCCESS
   */
  {
    path: '/payment-success',
    name: 'payment-success',
    component: PaymentSuccessView
  },

  /**
   * CHECKOUT (PRIVATE)
   */
  {
    path: '/checkout',
    name: 'checkout',
    component: CheckoutView,
    meta: {
      requiresAuth: true
    }
  },

  /**
   * ORDERS HISTORY (PRIVATE)
   */
  {
    path: '/orders',
    name: 'orders',
    component: OrderHistoryView,
    meta: {
      requiresAuth: true
    }
  },

  /**
   * PROFILE (PRIVATE)
   */
  {
    path: '/profile',
    name: 'profile',
    component: ProfileView,
    meta: {
      requiresAuth: true
    }
  }
]

/**
 * Create Router Instance
 */
const router = createRouter({
  history: createWebHistory(),
  routes
})

/**
 * Navigation Guard (Auth Middleware)
 */
router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  /**
   * Jika rute membutuhkan login tapi user belum terautentikasi
   */
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    // Alihkan paksa ke halaman login
    next({ name: 'signin' })
  } else {
    // Izinkan melanjutkan navigasi ke halaman tujuan
    next()
  }
})

export default router