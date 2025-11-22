import dotenv from "dotenv"
import mongoose from "mongoose"
dotenv.config()
export const connectDB=async()=>{
    try{
        const conn=await mongoose.connect(process.env.MONGO_URL);
        console.log("MONGODB CONNECTED",conn.connection.host)
    }
    catch(err){
        console.log("error",err)
    }
    
}