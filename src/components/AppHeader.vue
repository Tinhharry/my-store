<template>
  <header class="app-header">
    <nav>
      <ul class="nav-list">
        <li><router-link to="/">Trang chủ</router-link></li>
        <li><router-link to="/product">Sản phẩm</router-link></li>
        <li><router-link to="/cart">Giỏ hàng</router-link></li>

        <template v-if="currentUser">
          <li class="welcome">Chào, {{ currentUser.username }}</li>
          <li>
            <button @click="onLogout" class="logout-btn">Đăng xuất</button>
          </li>
        </template>

        <template v-else>
          <li><router-link to="/login">Đăng nhập</router-link></li>
          <li><router-link to="/register">Đăng ký</router-link></li>
        </template>
      </ul>
    </nav>
  </header>
</template>

<script setup>
import { useAuthStore } from '@/store/auth'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)
const { logout } = authStore
const router = useRouter()

function onLogout() {
  logout()
  router.push('/login')
}
</script>

<style scoped>
.app-header {
  background-color: #333;
  padding: 1rem;
  color: white;
}

.nav-list {
  list-style: none;
  display: flex;
  gap: 1rem;
  align-items: center;
}

.nav-list li a {
  color: white;
  text-decoration: none;
}

.nav-list li a:hover {
  text-decoration: underline;
}

.welcome {
  font-weight: bold;
}

.logout-btn {
  background: transparent;
  border: 1px solid white;
  color: white;
  padding: 0.3rem 0.6rem;
  cursor: pointer;
  border-radius: 4px;
}

.logout-btn:hover {
  background-color: white;
  color: #333;
}
</style>
