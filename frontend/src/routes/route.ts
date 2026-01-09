import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Signup from '../views/signup.vue'
import Login from '../views/Login.vue'
import Profile from '../views/Profile.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true } 
  },
  {
    path: '/auth/signup',
    name: 'signup',
    component: Signup
  },
  {
    path: '/auth/login',
    name: 'login',
    component: Login
  },
    {
    path: '/profile',
    name: 'profile',
    component: Profile,
    meta: { requiresAuth: true } 

  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  const isLoggedIn = !!localStorage.getItem('token')
  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/auth/login')
  }
  else if (
    isLoggedIn &&
    (to.path === '/auth/login' || to.path === '/auth/signup')
  ) {
    next('/')
  }
  else {
    next()
  }
})

export default router
