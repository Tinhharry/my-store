// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/HomePage.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'

import CartView from '@/views/CartView.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: LoginView },
{ path: '/register', name: 'Register', component: RegisterView },
  { path: '/gioi-thieu', name: 'GioiThieu', component: () => import('@/views/PageGioiThieu.vue') },
  { path: '/khuyen-mai', name: 'KhuyenMai', component: () => import('@/views/PageKhuyenMai.vue') },
  { path: '/dich-vu', name: 'DichVu', component: () => import('@/views/PageDichVu.vue') },
  { path: '/tin-tuc', name: 'TinTuc', component: () => import('@/views/PageTinTuc.vue') },
  { path: '/lien-he', name: 'LienHe', component: () => import('@/views/PageLienHe.vue') },
  {
  path: '/product/:id',name: 'ProductDetail',component: () => import('@/components/ProductDetail.vue')
},

   { path: '/cart', name: 'Cart', component: CartView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
