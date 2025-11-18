import express from "express";
import dotenv from "dotenv";
dotenv.config();
import authRouter from "./routes/auth.route.js";
import messageRouter from "./routes/message.route.js";
const app=express();
const PORT=process.env.PORT || 3000;

app.get("/",(req,res)=>{
    res.send("HelloWorld!");
});
app.use("/api/auth",authRouter);
app.use("/api/messages",messageRouter);

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})