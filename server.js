import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import postRouter from './routes/postRoutes.js'


const app = express()
dotenv.config()

app.use(express.json())
app.use('/posts',postRouter)

// Connection to MongoDB

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log(`Connected To Database`)
}).catch((err) => console.error(`MongoDB connection error:`, err));


app.listen(3000, () => {
    console.log(`Server is running at Port 3000`)
})