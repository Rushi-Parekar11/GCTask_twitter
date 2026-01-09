import { Router } from 'express'
import { createPost, getAllPosts, getUserByEmail, getUserTweets, login, signup } from '../controller/oprations'

const router = Router()

router.post('/auth/signup', signup)
router.post('/auth/login', login)


router.get('/', getAllPosts)
router.post('/', createPost)

router.get('/profile' , getUserByEmail)
router.get('/user/tweets', getUserTweets)

export {
  router  
} 
