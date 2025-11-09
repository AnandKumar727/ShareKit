import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
mongoose.connect(process.env.DB_URL)

import express from 'express'
import cors from 'cors'
import { login, signup } from './controller/user.controller.js'

const app = new express()
app.listen(process.env.PORT || 8080, ()=>console.log(`Server is running on ${process.env.PORT}`)
)

app.use(express.static('view'))
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cors({
  origin: 'http://127.0.0.1:5500',
}))

app.post('/api/signup', signup)
app.post('/api/login', login)