import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/about', name: 'about', component: () => import('../views/About.vue') },
  { path: '/products', name: 'products', component: () => import('../views/Products.vue') },
  { path: '/products/:id', name: 'product-detail', component: () => import('../views/ProductDetail.vue') },
  { path: '/category', name: 'category', component: () => import('../views/Category.vue') },
  { path: '/search', name: 'search', component: () => import('../views/Search.vue') },
  { path: '/featured', name: 'featured', component: () => import('../views/Featured.vue') },
  { path: '/new-arrivals', name: 'new-arrivals', component: () => import('../views/NewArrivals.vue') },
  { path: '/contact', name: 'contact', component: () => import('../views/Contact.vue') },
  { path: '/profile', name: 'profile', component: () => import('../views/Profile.vue') },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFound.vue') }
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})