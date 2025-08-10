import express from 'express'
import { createPost, deletePost, getAllPosts, updatePost } from '../controllers/postController.js'

const postRouter = express.Router()

postRouter.post('/addPosts',createPost)
postRouter.get('/getPosts',getAllPosts)
postRouter.delete('/delPosts/:id',deletePost)
postRouter.patch('/post/:id',updatePost)

export default postRouter