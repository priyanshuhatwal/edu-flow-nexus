import express from "express";
import { userRegister, loginUser,  getProfile, logoutUser } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";


const router = express.Router()


router.post('/admin', userRegister);
router.post('/login', loginUser);
router.post('/logout', logoutUser)
router.get('/profile', protect, getProfile)


export default router;