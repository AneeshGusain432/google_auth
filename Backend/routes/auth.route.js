import { Router } from "express";
import { googleLogin } from "../controller/auth.contoller.js";

const router = Router();

// Google OAuth login route
router.post("/google-login", googleLogin);


export default router;