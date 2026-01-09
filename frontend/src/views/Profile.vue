<template>
  <div class="min-h-screen flex justify-center bg-white">
    <div class="w-full max-w-4xl border-x border-gray-200">

      <!-- PROFILE HEADER -->
      <div class="p-6 border mt-2 rounded-lg border-gray-400  bg-gray-200">
        <div class="flex gap-4 items-center">
          <!-- Avatar -->
          <div
            class="w-20 h-20 rounded-full text-white flex items-center justify-center
                   text-3xl font-bold"
            :style="{ backgroundColor: avatarColor }"
          >
            {{ user.name.charAt(0).toUpperCase() }}
          </div>

          <!-- Info -->
          <div>
            <h1 class="text-2xl font-bold">{{ user.name }}</h1>
            <p class="text-gray-500">@{{ user.username }}</p>
            <p class="text-gray-600 text-sm">{{ user.email }}</p>
          </div>
        </div>
      </div>

      <!-- USER TWEETS -->
      <div>
        <h2 class="text-xl font-bold p-4">Tweets</h2>

<div
  v-for="tweet in tweets"
  :key="tweet.post_id"
  class="flex gap-3 p-4 border-b border-gray-200 hover:bg-gray-50 transition"
>
  <!-- Profile Circle -->
  <div class="h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
  :style="{ backgroundColor: avatarColor }">{{ user.name.slice(0,1) }}</div>

  <!-- Tweet Content -->
  <div class="flex-1">
    <div class="flex items-center gap-2">
      <p class="font-semibold text-gray-900">
        {{ user.name }}
      </p>
      <p class="text-gray-500 text-sm">
        {{ user.username }}
      </p>
      <span class="text-gray-400 text-sm">·</span>
      <span class="text-gray-400 text-sm">2h</span>
    </div>

    <p class="mt-1 text-gray-800 leading-relaxed">
      {{ tweet.content }}
    </p>

    <!-- Actions -->
    <div class="flex justify-between max-w-md mt-3 text-gray-500 text-sm">
      <!-- <button class="hover:text-blue-500">💬 Reply</button>
      <button class="hover:text-green-500">🔁 Repost</button>
      <button class="hover:text-red-500">❤️ Like</button>
      <button class="hover:text-blue-500">📤 Share</button> -->
    </div>
  </div>
</div>


        <p v-if="tweets.length === 0" class="p-4 text-gray-500">
          No tweets yet
        </p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'

/* =====================
   USER DATA (STATIC FOR NOW)
===================== */


interface Tweet {
  post_id: number
  content: string
  created_at: string
}
interface User {
  id: number
  name: string
  username: string
  email: string
}


const tweets = ref<Tweet[]>([])
const user = ref<User>({
  id: 0,
  name: '',
  username: '',
  email: ''
})


const fetchUserTweets = async () => {
  try {
    const res = await axios.get(
      'http://localhost:3000/user/tweets',
      { params: { username: user.value.username } }
    )
    tweets.value = res.data.posts
  } catch (err) {
    console.error('Failed to fetch user tweets', err)
  }
}


const fetchUserProfile = async () => {
  const email = localStorage.getItem("email")

  if (!email) {
    console.error("No email found in localStorage")
    return
  }

  try {
    const res = await axios.get("http://localhost:3000/profile", {
      params: { email }
    })

    user.value = res.data.user
    await fetchUserTweets()
  } catch (err) {
    console.error("Failed to fetch user profile", err)
  }
}


const avatarColor = computed(() => {
  const charCode = user.value.name.toUpperCase().charCodeAt(0)
  const hue = (charCode * 37) % 360
  return `hsl(${hue}, 70%, 50%)`
})


onMounted(fetchUserProfile)
</script>
