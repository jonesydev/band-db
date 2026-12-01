<script setup>
import { ref } from 'vue'

const username = ref('')
const password = ref('')
const showPassword = ref(false)

const handleLogin = () => {
  // Handle your authentication logic here
  console.log('Submitting:', { 
    userName: username.value, 
    password: password.value 
  })
}
</script>

<template>
  <form @submit.prevent="handleLogin" class="login-form">
    <h2>Login</h2>
    <div class="form-group">
      <label for="username">Username</label>
      <input
        id="username"
        v-model="username"
        type="text"
        autocomplete="username"
        placeholder="Enter username"
        required
      />
    </div>

    <div class="form-group">
      <label for="password">Password</label>
      <div class="password-wrapper">
        <input
          id="password"
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          autocomplete="current-password"
          placeholder="Enter password"
          required
        />
        <button 
          type="button" 
          @click="showPassword = !showPassword"
          class="toggle-btn"
        >
          {{ showPassword ? 'Hide' : 'Show' }}
        </button>
      </div>
    </div>

    <button type="submit" class="submit-btn">Log In</button>
  </form>
</template>

<style scoped>
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 320px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.password-wrapper {
  display: flex;
  gap: 0.5rem;
}

.password-wrapper input {
  flex: 1;
}

input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.toggle-btn {
  padding: 0 0.75rem;
  cursor: pointer;
}

.submit-btn {
  padding: 0.6rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}
</style>
