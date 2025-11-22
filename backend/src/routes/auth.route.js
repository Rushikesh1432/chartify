import express from "express"
import {login,signup,logout,clear,users,updateProfile} from "../controller/auth.controller.js"
import { protectRoute } from "../middleware/auth.middleware.js"

const router=express.Router()
router.post("/login",login)

router.post("/signup",signup)

router.post("/logout",logout)
router.delete("/clear",clear)
router.get("/users",users)

router.put("/update",protectRoute,updateProfile)
export default router;
