import { Router } from "express";
import { validateRegisterUser,validateLoginUser } from "../validator/auth.validator.js";
// import { validateLoginUser } from "../validator/auth.validator.js";
import { register,login, googleCallback,getMe  } from "../controller/auth.controller.js";
// import { login } from "../controller/auth.controller.js";   
import { authenticateUser } from "../middlewares/auth.middlewares.js";
import passport from "passport";
const router = Router();

router.post("/register", validateRegisterUser, register);
router.post("/login", validateLoginUser, login);
router.get("/google", passport.authenticate("google",{scope:["profile","email"]}));
router.get("/google/callback", passport.authenticate("google",{session:false,failureRedirect:"http://localhost:5173/login"}),googleCallback);
router.get('/me', authenticateUser, getMe);
export default router;