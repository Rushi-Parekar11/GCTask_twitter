<template>
  <div class="p-6 max-w-md mx-auto">
    <h2 class="text-xl font-bold mb-4">Sign Up</h2>

    <input v-model="name" placeholder="Name" class="input" />
    <input v-model="username" placeholder="Username" class="input" @keydown.space.prevent />
    <input v-model="bio" placeholder="Bio" class="input" />
    <input v-model="email" placeholder="Email" class="input" />
    <input v-model="password" type="password" placeholder="Password" class="input" />

    <button @click="signup" class="btn w-full mt-2">Sign Up</button>

    <!-- LOGIN LINK -->
    <p class="text-center mt-4 text-sm text-gray-600">
      Already have an account?
      <RouterLink to="/auth/login" class="text-blue-500 font-semibold hover:underline">
        Login
      </RouterLink>
    </p>
  </div>
</template>


<script setup lang="ts">
import axios from 'axios'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const name = ref('')
const username = ref('@')
const email = ref('')
const password = ref('')
const bio = ref('')


const router = useRouter()

const signup = async () => {
  try {
    const cleanUsername ='@' + username.value.replace(/@/g, '').replace(/\s/g, '')
    await axios.post('http://localhost:3000/auth/signup', {
      name: name.value,
      username: cleanUsername,
      email: email.value,
      password: password.value,
      bio: bio.value
    })


    router.push('/auth/login')
  } catch (error) {
    console.error(error)
    alert('Signup failed')
  }
}
</script>

<style>
.input {
  display: block;
  width: 100%;
  margin-bottom: 10px;
  padding: 8px
}

.btn {
  background: #1d9bf0;
  color: white;
  padding: 8px 16px
}
</style>
