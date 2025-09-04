import { Router } from "express";
import {
  getProfile,
  update,
  updateForm,
} from "../controllers/profile.controller.js";
import { PROTECTED } from "../middleware/auth.js";

const router = new Router();

router.get("/", PROTECTED, getProfile);
router.get("/edit", PROTECTED, updateForm);
router.post("/edit", PROTECTED, update);

export default router;
