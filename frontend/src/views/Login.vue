<template>
  <div class="p-6 max-w-md mx-auto">
    <h2 class="text-xl font-bold mb-4">Login</h2>

    <input v-model="email" placeholder="Email" class="input" />
    <input
      v-model="password"
      type="password"
      placeholder="Password"
      class="input"
    />

    <button @click="login" class="btn w-full mt-2">Login</button>

    <!-- SIGNUP LINK -->
    <p class="text-center mt-4 text-sm text-gray-600">
      Create new account?
      <RouterLink
        to="/auth/signup"
        class="text-blue-500 font-semibold hover:underline"
      >
        Sign up
      </RouterLink>
    </p>
  </div>
</template>

<script setup lang="ts">
import axios from 'axios'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  try {
    const res = await axios.post('http://localhost:3000/auth/login', {
      email: email.value,
      password: password.value
    })

    localStorage.setItem('token', res.data.token)
    localStorage.setItem('email', email.value)

    router.push('/')
  } catch (error) {
    alert('Invalid email or password')
    console.error(error)
  }
}
</script>

<style>
.input {
  display: block;
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
}
.btn {
  background: #1d9bf0;
  color: white;
  padding: 8px 16px;
}
</style>
