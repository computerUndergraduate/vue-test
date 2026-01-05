import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('userStore', () => {
  const isLoggedIn = ref(false)
  const user = ref<{ username: string } | null>(null)

  // 用户账户数据
  const users = ref<Array<{ username: string; password: string }>>([
    { username: 'admin', password: '123456' },
    { username: 'user1', password: 'password1' },
    { username: 'user2', password: 'password2' },
  ])

  const login = (username: string, password: string) => {
    const foundUser = users.value.find((u) => u.username === username && u.password === password)
    if (foundUser) {
      isLoggedIn.value = true
      user.value = { username }
      return true
    }
    return false
  }

  const register = (username: string, password: string) => {
    const existingUser = users.value.find((u) => u.username === username)
    if (existingUser) {
      return false // 用户名已存在
    }
    users.value.push({ username, password })
    return true
  }

  const logout = () => {
    isLoggedIn.value = false
    user.value = null
  }

  return { isLoggedIn, user, users, login, register, logout }
})
