import { createRouter, createWebHistory } from 'vue-router'

// views
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import CatalogView from '@/views/CatalogView.vue'
import ProductDetailView from '@/views/ProductDetail.vue'
import PaymentSuccessView from '@/views/PaymentSuccessView.vue'
import OrderHistoryView from '@/views/OrderHistoryView.vue'

// auth store
import { useAuthStore } from '@/stores/auth'

/**
 * routes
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
    component: () => import('@/views/LoginView.vue')
  },

  /**
   * REGISTER
   */
  {
    path: '/signup',
    name: 'signup',
    component: () => import('@/views/RegisterView.vue')
  },

  /**
   * CART
   * PRIVATE ROUTE
   */
  {
    path: '/cart',
    name: 'cart',

    component: () => import('@/views/CartView.vue'),

    meta: {
      requiresAuth: true
    }
  },

  {
  path: '/payment-success',

  name: 'payment-success',

  component:
    PaymentSuccessView
  },

  /**
   * CHECKOUT
   * PRIVATE ROUTE
   */
  {
    path: '/checkout',
    name: 'checkout',

    component: () => import('@/views/CheckoutView.vue'),

    meta: {
      requiresAuth: true
    }
  },

  {
  path: '/orders',

  name: 'orders',

  component:
    OrderHistoryView,

  meta: {
    requiresAuth: true
  }
},

  /**
   * PROFILE
   * PRIVATE ROUTE
   */
  {
    path: '/profile',
    name: 'profile',

    component: () => import('@/views/ProfileView.vue'),

    meta: {
      requiresAuth: true
    }
  }
]

/**
 * create router
 */
const router = createRouter({

  // history mode
  history: createWebHistory(),

  // routes
  routes
})

/**
 * middleware auth
 */
router.beforeEach((to) => {

  // auth store
  const auth = useAuthStore()

  /**
   * kalau route private
   * tapi belum login
   */
  if (to.meta.requiresAuth && !auth.isAuthenticated) {

    // redirect login
    return '/signin'
  }

  // lanjut route
  return true
})

export default router