import { Router } from "express";
import {
  googleAuth,
  signIn,
  signOut,
  signUp,
  verifyOtp,
} from "../controllers/auth.controller";

const router = Router();

router.post("/signup", signUp);
router.post("/verify-otp", verifyOtp);
router.post("/signIn", signIn);
router.post("signout", signOut);
router.post("/google", googleAuth);

export default router;
