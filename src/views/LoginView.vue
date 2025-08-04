<template>
  <div class="login-container">
    <form class="login-box" @submit.prevent="handleLogin">
      <h2>Đăng nhập</h2>

      <input
        v-model="username"
        type="text"
        placeholder="Tên đăng nhập"
        required
      />
      <input
        v-model="password"
        type="password"
        placeholder="Mật khẩu"
        required
      />
      <button type="submit">Đăng nhập</button>

      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/store/auth'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const errorMessage = ref('')
const authStore = useAuthStore()
const router = useRouter()

const handleLogin = async () => {
  errorMessage.value = ''
  const success = await authStore.login(username.value, password.value)
  if (success) {
    router.push('/')
  } else {
    errorMessage.value = 'Tên đăng nhập hoặc mật khẩu không đúng.'
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(to bottom right, #e0eafc, #cfdef3);
}

.login-box {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.login-box h2 {
  text-align: center;
  margin-bottom: 1rem;
  color: #333;
}

.login-box input {
  padding: 0.75rem 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.login-box input:focus {
  border-color: #3498db;
  outline: none;
}

.login-box button {
  padding: 0.75rem;
  background-color: #3498db;
  color: white;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.login-box button:hover {
  background-color: #2980b9;
}

.error {
  color: red;
  text-align: center;
  font-size: 0.95rem;
}
</style>
