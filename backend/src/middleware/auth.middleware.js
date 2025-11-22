import jwt from "jsonwebtoken"
import User from "../models/user.model.js"
import dotenv from "dotenv"
dotenv.config()


export const protectRoute=async(req,res,next)=>{
    try{ 
        const token=req.cookies.jwt;

        if(!token){
            return res.status(400).json({message:"Unauthorized-no token"})
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET)

        if(!decoded){
            return res.status(500).json({message:"Unauthorized-invalid token"})
        }
        console.log(decoded.userId);
        const user=await User.findById(decoded.userId).select("-password")
        req.user=user
        next()
    }
        catch(err){
            console.log(err)
        }
    

}