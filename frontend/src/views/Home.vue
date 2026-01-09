<template>
  <div class="min-h-screen flex justify-center bg-white">
    <div class="flex w-full max-w-7xl">

      <main class="flex-1 border-x border-gray-200">
        <h1 class="text-xl font-bold p-4">Latest Tweets</h1>

        <!-- TWEET BOX -->
        <div class="p-4 border border-gray-200 flex gap-4 mb-5">
          <div
            class="w-12 h-12 text-white rounded-full flex justify-center items-center
                   text-xl font-semibold bg-[#512da8]"
          >
            {{ user?.name.toUpperCase().slice(0, 1) }}
          </div>

          <div class="flex-1">
            <input
              class="w-full outline-none text-lg"
              placeholder="What's happening?"
              v-model="newPost"
            />
            <div class="flex justify-end mt-2">
              <button
                class="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold"
                @click="createPost"
              >
                Tweet
              </button>
            </div>
          </div>
        </div>

        <!-- TWEETS -->
        <div
          v-for="tweet in tweets"
          :key="tweet.post_id"
          class="p-4 border-b border-gray-200 hover:bg-gray-50"
        >
          <div class="flex gap-3">
            <div
              class="w-10 h-10 flex justify-center items-center text-white rounded-full font-semibold"
              :style="{ backgroundColor: getAvatarColor(tweet.name) }"
            >
              {{ tweet.name.charAt(0).toUpperCase() }}
            </div>

            <div class="flex-1">
              <p class="font-bold">
                {{ tweet.name }}
                <span class="text-gray-500 font-normal ml-1">
                  {{ tweet.username }}
                </span>
              </p>

              <p class="mt-1">{{ tweet.content }}</p>

              <div class="flex gap-6 mt-3 text-gray-500">
                <HeartIcon class="w-5 h-5 hover:text-red-500 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </main>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { HeartIcon } from '@heroicons/vue/24/outline'

interface Tweet {
  post_id: number
  content: string
  created_at: string
  name: string
  username: string
}

interface User {
  id: number
  name: string
  username: string
  email: string
}

const tweets = ref<Tweet[]>([])
const newPost = ref('')
const user = ref<User | null>(null)

/* FUNCTIONS (must be in script setup) */

const getAvatarColor = (name: string) => {
  const charCode = name.charCodeAt(0)
  const hue = (charCode * 37) % 360
  return `hsl(${hue}, 70%, 50%)`
}

const fetchUser = async () => {
  const email = localStorage.getItem('email')
  if (!email) return

  const res = await axios.get('http://localhost:3000/profile', {
    params: { email }
  })
  user.value = res.data.user
}

const fetchTweets = async () => {
  const res = await axios.get('http://localhost:3000')
  tweets.value = res.data.posts
}

const createPost = async () => {
  if (!newPost.value.trim() || !user.value) return

  await axios.post('http://localhost:3000', {
    user_id: user.value.id,
    content: newPost.value
  })

  newPost.value = ''
  fetchTweets()
}

onMounted(() => {
  fetchTweets()
  fetchUser()
})
</script>
