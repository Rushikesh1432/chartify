import mongoose from "mongoose";
import { generateToken } from "../lib/util.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import cloud from "../lib/cloudnary.lib.js";

export const signup = async (req, res) => {
    const { fullName, email, password } = req.body;
    try {
        if (!email || !password || !fullName) {
            return res.status(400).json({ message: "ALL FIELDS REQUIRED" })
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "password id less than 6" })
        }

        const exist=await User.findOne({email})
        if(exist){
            res.status(500).json("user alredy exist")
        }

        const salt = await bcrypt.genSalt(10)
        const hashpass = await bcrypt.hash(password, salt)
        const newUser = new User({
            email,
            fullName,
            password: hashpass

        });
        if (newUser) {
            await newUser.save()
            generateToken(newUser._id, res)
            res.status(201).json({
                _id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profilePic: newUser.profilePic
            })
        }
        else {
            console.log("error in sign up controller")
            res.status(500).json({ Message: "server" })
        }

    } catch (err) {
        console.log("error",err)
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            res.status(400).json(message, "ALL Fields required");
        }
        const user = await User.findOne({ email })
        if (!user) { res.status(500).json({ message: "NO MATCH FOUND" }) }

        let check = await bcrypt.compare(password, user.password)
        if (!check) {
            res.status(400).json({ message: "Incorrect password" });
        }
        generateToken(user._id, res);

        res.status(201).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic
        })
    }
    catch (err) {
        console.log(err)
    }
}
export const logout = (req, res) => {
    try{
        res.cookie("jwt","",{maxAge:0})
        res.status(200).json({message:"logged out"})
    }
    catch(err){
        res.status(500).json({message:err})
    }
}


export const clear=async(req,res)=>{
    await User.deleteMany({})
    const a=await User.find({})
    res.status(200).json({message:"cleared"})
}

export const users=async(req,res)=>{
    const a=await User.find().select(["fullName","email"])
    res.status(200).json(a)
}

export const updateProfile=async(req,res)=>{
    const {profilePic}=req.user.profilePic
    const userId=req.user._id;

    if(!profilePic){
        res.status(400).json({message:"profile pic required"})
    }

    
    const updateResponse=await cloud.uploader.upload(profilePic);
    const updatedUser=await User.findByIdAndUpdate(userId,{profilePic:uploadResponse.secure_url},{new:true})

    res.status(200).json({updatedUser})
}


