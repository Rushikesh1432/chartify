import express from "express";
const router=express.Router();



router.get("/login",(req,res)=>{
        res.send("Login Endpoint");
});
router.get("/logout",(req,res)=>{
        res.send("Logout Endpoint");
});
router.get("/signin",(req,res)=>{
        res.send("signin");
});


export default router;