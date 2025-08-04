<template>
  <div class="auth-wrapper">
    <div class="auth-card">
      <h2 class="auth-title">Đăng ký</h2>
      <form @submit.prevent="onRegister">
        <input
          v-model.trim="username"
          placeholder="Tên đăng nhập"
          class="auth-input"
          required
        />
        <input
          v-model="password"
          type="password"
          placeholder="Mật khẩu"
          class="auth-input"
          required
        />
        <input
          v-model="confirmPassword"
          type="password"
          placeholder="Nhập lại mật khẩu"
          class="auth-input"
          required
        />
        <button type="submit" class="auth-button">Đăng ký</button>
      </form>
      <p class="auth-link">
        Đã có tài khoản?
        <span @click="goToLogin">Đăng nhập</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/store/auth'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const auth = useAuthStore()
const router = useRouter()

const onRegister = () => {
  const userVal = username.value.trim()
  const passVal = password.value.trim()
  const confirmVal = confirmPassword.value.trim()

  if (!userVal || !passVal || !confirmVal) {
    alert('Vui lòng nhập đầy đủ thông tin.')
    return
  }

  if (passVal.length < 6) {
    alert('Mật khẩu phải có ít nhất 6 ký tự.')
    return
  }

  if (passVal !== confirmVal) {
    alert('Mật khẩu nhập lại không khớp.')
    return
  }

  const success = auth.register({ username: userVal, password: passVal })

  if (success) {
    alert('Đăng ký thành công!')
    router.push('/login')
  } else {
    alert('Tên đăng nhập đã tồn tại.')
  }
}

const goToLogin = () => {
  router.push('/login')
}
</script>

<style scoped>
.auth-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f0f2f5;
}

.auth-card {
  background-color: #fff;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.auth-title {
  font-size: 26px;
  margin-bottom: 24px;
  color: #333;
}

.auth-input {
  width: 100%;
  padding: 12px;
  margin-bottom: 16px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
}

.auth-button {
  width: 100%;
  padding: 12px;
  background-color: #42b983;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.auth-button:hover {
  background-color: #379c70;
}

.auth-link {
  margin-top: 16px;
  font-size: 14px;
  color: #666;
}

.auth-link span {
  color: #42b983;
  cursor: pointer;
  text-decoration: underline;
}
</style>
