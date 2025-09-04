import { Router } from "express";
import {
  login,
  loginPage,
  logout,
  register,
  registerPage,
} from "../controllers/auth.controller.js";
import { GUEST, PROTECTED } from "../middleware/auth.js";

const router = new Router();

router.get("/login", GUEST, loginPage);
router.get("/register", GUEST, registerPage);
router.post("/login", GUEST, login);
router.post("/register", GUEST, register);
router.get("/logout", PROTECTED, logout);

export default router;
