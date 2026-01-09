  <template>
    <div class="min-h-screen bg-white ">

      <!-- LEFT SIDEBAR (FIXED) -->
<div class="w-64 p-4 hidden md:block fixed left-6 top-0 h-screen bg-white">
  <img src="./assets/twitter.png" class="w-10 h-10 rounded-full" />

  <div class="space-y-4 text-lg font-medium mt-10 text-gray-800">
    <RouterLink to="/" class="flex items-center gap-3 cursor-pointer hover:text-blue-500">
      <HomeIcon class="w-6 h-6 stroke-current" />
      Home
    </RouterLink>

    <!-- <div class="flex items-center gap-3 cursor-pointer hover:text-blue-500">
      <MagnifyingGlassIcon class="w-6 h-6 stroke-current" />
      Explore
    </div> -->

<div
  class="flex items-center gap-3 cursor-pointer hover:text-red-500"
  @click="logout"
>
  <ArrowRightOnRectangleIcon  class="w-6 h-6 stroke-current" />
  Logout
</div>


    <!-- <div class="flex items-center gap-3 cursor-pointer hover:text-blue-500">
      <BookmarkIcon class="w-6 h-6 stroke-current" />
      Save
    </div> -->

  <RouterLink
  to="/profile"
  class="flex items-center gap-3 cursor-pointer hover:text-blue-500"
>
  <UserIcon class="w-6 h-6 stroke-current" />
  Profile
</RouterLink>

  </div>

  <button class="mt-6 w-full bg-blue-500 text-white py-3 rounded-full font-bold">
    Tweet
  </button>
</div>


      <!-- CENTER CONTENT (SCROLLS) -->
      <main
        class="ml-[20rem] mr-[24rem] px-6 border-x border-gray-200 min-h-screen"
        style="margin-left: 16rem; margin-right: 20rem;"
      >
        <router-view />
      </main>

      <!-- RIGHT SIDEBAR (FIXED) -->
<aside
  class="w-80 p-4 hidden lg:block fixed right-6 top-0 h-screen bg-white"
>
  <!-- Search Input -->
  <input
    v-model="searchQuery"
    class="w-full bg-gray-100 p-3 rounded-full outline-none mb-4"
    placeholder="Search Twitter"
  />

  <!-- WHAT'S HAPPENING (Initial) -->
  <div
    v-if="!searchQuery"
    class="bg-gray-100 rounded-xl p-4"
  >
    <h2 class="font-bold text-lg mb-3">What's happening</h2>
    <ul class="text-sm text-gray-600 space-y-2">
      <li>🔥 Elon musk</li>
      <li>🚀 growth catalysts</li>
      <li>☕ virat kohli</li>
    </ul>
  </div>

  <!-- SEARCH RESULTS (Tweets) -->
  <div
    v-else
    class="bg-gray-100 rounded-xl p-4 space-y-3"
  >
    <h2 class="font-bold text-lg mb-3">Search results</h2>

    <!-- No results -->
    <p
      v-if="filteredTweets.length === 0"
      class="text-sm text-gray-500"
    >
      No tweets found
    </p>

    <!-- Results list -->
<div
  v-for="tweet in filteredTweets.slice(0, 5)"
  :key="tweet.post_id"
  class="border-b border-gray-300 pb-3 last:border-none"
>
  <!-- User -->
  <div class="text-sm font-semibold text-gray-900">
    {{ tweet.name }}
    <span class="text-gray-500 font-normal ml-1">
      @{{ tweet.username }}
    </span>
  </div>

  <!-- Content -->
  <p class="text-sm text-gray-800 mt-1">
    {{ tweet.content }}
  </p>

  <!-- Time -->
  <p class="text-xs text-gray-500 mt-1">
    {{ new Date(tweet.created_at).toLocaleString() }}
  </p>
</div>

  </div>
</aside>


    </div>
  </template>



<script setup lang="ts">
  import axios from 'axios'

import {
    HomeIcon,
    UserIcon,
    ArrowRightOnRectangleIcon 

} from '@heroicons/vue/24/outline'
import { useRouter } from 'vue-router'
import { ref, onMounted ,computed} from 'vue'


interface Tweet {
  post_id: number
  content: string
  created_at: string
  name: string
  username: string
}

const router = useRouter()
const tweets = ref<Tweet[]>([])


const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('email')

  router.push('/auth/signup')
}

const searchQuery = ref('')

const filteredTweets = computed(() => {
  if (!searchQuery.value.trim()) return tweets.value

  const q = searchQuery.value.toLowerCase()

  return tweets.value.filter(tweet =>
    tweet.content.toLowerCase().includes(q) ||
    tweet.name.toLowerCase().includes(q) ||
    tweet.username.toLowerCase().includes(q)
  )
})

const fetchTweets = async () => {
  try {
    const response = await axios.get('http://localhost:3000')
    tweets.value = response.data.posts
  } catch (err) {
    console.error('Failed to fetch tweets', err)
  }
}

onMounted(fetchTweets)


</script>