import dotenv from "dotenv"
import express from "express"
import cookieParser from "cookie-parser"

import path from "path"
import authRouter from "./routes/auth.route.js"
import {connectDB} from "./lib/connectBD.js"

dotenv.config()
const PORT= process.env.port || 9000
const app=express()
connectDB()
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRouter)
 


app.get("/",(req,res)=>{
    res.send("Hello")
})
app.listen(PORT,()=>{
    console.log("server running at",PORT)
}) 