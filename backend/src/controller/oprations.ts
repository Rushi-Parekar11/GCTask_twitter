import { Request, Response } from 'express'
import {pool} from '../db'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const JWT_SECRET = 'secret123'

const signup = async (req: Request, res: Response) => {
  try {
    const { name, username, email, password,bio } = req.body
    if (!name || !username || !email || !password || !bio) {
      return res.status(400).json({ message: 'All fields required' })
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const result = await pool.query(`
      INSERT INTO users (name, username, email, password, bio)
      VALUES ($1, $2, $3, $4 ,$5)
      RETURNING id, name, username`,[name, username, email, hashedPassword,bio]
    )
    res.status(201).json({ user: result.rows[0] })
  } catch (err) {
    res.status(500).json({ message: 'Signup failed' })
  }
}

const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email] )
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    const user = result.rows[0]
    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    const token = jwt.sign({ id: user.id }, JWT_SECRET, {expiresIn: '7d'})
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        username: user.username
      }
    })
  } catch (err) {
    res.status(500).json({ message: 'Login failed' })
  }
}

const getAllPosts = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT
        posts.id AS post_id,
        posts.content,
        posts.created_at,
        users.name,
        users.username
      FROM posts
      JOIN users ON users.id = posts.user_id
      ORDER BY posts.created_at DESC
    `)

    res.status(200).json({posts: result.rows
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch posts'
    })
  }
}

const createPost = async (req: Request, res: Response) => {
  try {
    const { user_id, content } = req.body
    if (!user_id || !content) {
      return res.status(400).json({
        success: false,
        message: 'user_id and content are required'
      })
    }
    const result = await pool.query( `
      INSERT INTO posts (user_id, content)
      VALUES ($1, $2)
      RETURNING id AS post_id, user_id, content, created_at`,
      [user_id, content]
    )

    res.status(201).json({
      success: true,
      post: result.rows[0]
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: 'Failed to create post'
    })
  }
}

const getUserByEmail = async (req: Request, res: Response) => {
  try {
    const { email } = req.query

    const result = await pool.query(
      'SELECT id, name, username, email,bio,created_at FROM users WHERE email = $1',
      [email]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({ user: result.rows[0] })
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch user' })
  }
}

const getUserTweets = async (req: Request, res: Response) => {
  try {
    const { username } = req.query

    if (!username) {
      return res.status(400).json({
        message: 'username is required'
      })
    }

    const result = await pool.query(
      `
      SELECT
        posts.id AS post_id,
        posts.content,
        posts.created_at,
        users.name,
        users.username
      FROM posts
      JOIN users ON users.id = posts.user_id
      WHERE users.username = $1
      ORDER BY posts.created_at DESC
      `,
      [username]
    )

    res.status(200).json({
      posts: result.rows
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      message: 'Failed to fetch user tweets'
    })
  }
}

const updateProfileInfoByEmail = async (req: Request, res: Response) => {
  try {
    const { name, username, bio, email } = req.body
    if (!name || !username || !bio || !email) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    const result = await pool.query(      `
      UPDATE users SET name = $1,username = $2,bio = $3 WHERE email = $4 RETURNING id, name, username, bio, email`,
      [name, username, bio, email]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'User not found'
      })
    }
    res.status(200).json({
      message: 'Profile updated successfully',
      user: result.rows[0]
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      message: 'Failed to update profile'
    })
  }
}


export{
    getAllPosts,createPost,signup,login,getUserByEmail,getUserTweets,updateProfileInfoByEmail
}