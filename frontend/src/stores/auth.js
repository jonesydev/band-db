import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import router from '@/router'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user')))
  const token = ref(localStorage.getItem('token'))
  const returnUrl = ref(null)

  const isAuthenticated = computed(() => !!user.value && !!token.value);
  
  async function login(username, password) {
    
    try {
      const response = await fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();

      user.value = data.user;
      token.value = data.token;
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);

      router.push(returnUrl.value || '/')
    } catch (err) {
      err.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    router.push('/login');
  }
  
  return { user, token, returnUrl, isAuthenticated, login, logout }
})