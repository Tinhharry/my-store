// stores/auth.js hoặc @/store/auth.js

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const users = ref([
    { username: 'admin', password: '123456' }
  ])

  const currentUser = ref(null)

  const login = (username, password) => {
    const foundUser = users.value.find(
      user => user.username === username && user.password === password
    )

    if (foundUser) {
      currentUser.value = foundUser
      return true
    }

    return false
  }

  const register = ({ username, password }) => {
    // Kiểm tra nếu username đã tồn tại
    const exists = users.value.find(user => user.username === username)
    if (exists) {
      return false // Đăng ký thất bại
    }

    // Thêm tài khoản mới
    users.value.push({ username, password })
    return true
  }

  const logout = () => {
    currentUser.value = null
  }

  return {
    users,
    currentUser,
    login,
    register,
    logout
  }
})
