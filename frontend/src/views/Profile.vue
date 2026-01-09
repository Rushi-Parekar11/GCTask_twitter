<template>
  <div class="min-h-screen flex justify-center bg-white">
    <div class="w-full max-w-4xl border-x border-gray-200">

      <!-- TOP BAR -->
      <div class="flex items-center gap-4 px-4 py-3 border-b border-gray-200">
        <RouterLink to="/" class="text-xl cursor-pointer hover:text-blue-500">←</RouterLink>

        <div>
          <h1 class="font-bold text-lg">{{ user.name }}</h1>
          <p class="text-sm text-gray-500">{{ tweets.length }} Tweets</p>
        </div>
      </div>

      <!-- COVER IMAGE -->
      <div class="h-48 bg-gray-300 m-1 relative"></div>

      <!-- PROFILE INFO -->
      <div class="px-6 pb-4 relative">

        <!-- AVATAR -->
        <div class="absolute -top-16 w-32 h-32 rounded-full border-4 border-white
                 flex items-center justify-center text-white text-4xl font-bold"
          :style="{ backgroundColor: avatarColor }">
          {{ user.name.charAt(0).toUpperCase() }}
        </div>

        <!-- EDIT BUTTON -->
        <div class="flex justify-end pt-4">
          <button class="border border-blue-500 text-blue-500 px-4 py-1
           rounded-full font-semibold hover:bg-blue-50" @click="showEditProfile = true">
            Edit profile
          </button>
        </div>


        <!-- EDIT PROFILE MODAL -->
        <div v-if="showEditProfile" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div class="bg-white w-full max-w-md rounded-lg p-6 relative">
            <!-- Close -->
            <button class="absolute top-3 right-3 text-gray-500 hover:text-black"
              @click="showEditProfile = false">✕</button>
            <h2 class="text-xl font-bold mb-4">Edit Profile</h2>

            <input v-model="user.name" placeholder="Name" class="w-full border p-2 rounded mb-3" />
            <input v-model="user.username" placeholder="Username" class="w-full border p-2 rounded mb-3" />
            <textarea v-model="user.bio" placeholder="Bio" class="w-full border p-2 rounded mb-3"></textarea>

            <div class="flex justify-end gap-2">
              <button class="px-4 py-1 border rounded" @click="showEditProfile = false">
                Cancel
              </button>

              <button class="px-4 py-1 bg-blue-500 text-white rounded" @click="saveProfile">
                Save
              </button>
            </div>
          </div>
        </div>


        <!-- USER DETAILS -->
        <div class="mt-16">
          <h2 class="text-xl font-bold">{{ user.name }}</h2>
          <p class="text-gray-500">{{ user.username }}</p>

          <p class="mt-3 text-gray-800">
            {{ user.bio || 'No bio added yet.' }}
          </p>

          <p class="text-gray-500 text-sm mt-2">
            📅 Joined {{ new Date(user.created_at).toLocaleDateString('en-US', {
              month: 'long',
              year: 'numeric'
            }) }}
          </p>


        </div>
      </div>

      <!-- TABS -->
      <div class="flex justify-around border border-gray-200 m-1 bg-[#f3f4f6] text-gray-500 font-semibold">
        <button class="py-3 border-blue-500 text-blue-500">
          Tweets
        </button>

      </div>

      <!-- TWEETS -->
      <div class="mb-10">
        <div v-for="tweet in tweets" :key="tweet.post_id"
          class="flex gap-3 p-4 border-b border-gray-200 hover:bg-gray-50 transition">
          <!-- Avatar -->
          <div class="w-10 h-10 rounded-full flex items-center justify-center
                   text-white font-bold shrink-0" :style="{ backgroundColor: avatarColor }">
            {{ user.name.charAt(0).toUpperCase() }}
          </div>

          <!-- Tweet Content -->
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <p class="font-semibold">{{ user.name }}</p>
              <p class="text-gray-500 text-sm">{{ user.username }}</p>
              <span class="text-gray-400 text-sm">·</span>
              <span class="text-gray-400 text-sm">
                {{
                  new Date(user.created_at).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short'
                  })
                }}
              </span>
            </div>

            <p class="mt-1 text-gray-800 leading-relaxed">
              {{ tweet.content }}
            </p>
          </div>
        </div>

        <p v-if="tweets.length === 0" class="p-6 text-center text-gray-500">
          No tweets yet
        </p>
      </div>

    </div>
  </div>
</template>


<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'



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
  bio: string
  created_at: string
}



const tweets = ref<Tweet[]>([])
const showEditProfile = ref(false)
const user = ref<User>({
  id: 0,
  name: '',
  username: '',
  email: '',
  bio: '',
  created_at: ''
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
    console.log(res.data.user)
    await fetchUserTweets()
  } catch (err) {
    console.error("Failed to fetch user profile", err)
  }
}

const saveProfile = async () => {
  try {
    const email = localStorage.getItem('email')
    if (!email) {
      alert('No email found')
      return
    }

    const res = await axios.put('http://localhost:3000/profile/editprofile', {
      name: user.value.name,
      username: user.value.username,
      bio: user.value.bio,
      email
    })

    user.value = res.data.user
    showEditProfile.value = false
    alert('Profile updated successfully.')
  } catch (error) {
    console.error('Failed to update profile', error)
    alert('Failed to update profile')
  }
}

const avatarColor = computed(() => {
  const charCode = user.value.name.toUpperCase().charCodeAt(0)
  const hue = (charCode * 37) % 360
  return `hsl(${hue}, 70%, 50%)`
})


onMounted(fetchUserProfile)
</script>
