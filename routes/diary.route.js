import { Router } from "express";
import {
  createDiary,
  getAlldiaries,
  getDiary,
  getMydiaries,
  leaveComment,
  update,
  updateForm,
} from "../controllers/diary.controller.js";
import { PROTECTED } from "../middleware/auth.js";

const router = new Router();

router.get("/my", PROTECTED, getMydiaries);
router.get("/all", PROTECTED, getAlldiaries);
router.post("/add", PROTECTED, createDiary);
router.get("/:id", PROTECTED, getDiary);
router.get("/edit/:id", PROTECTED, updateForm);
router.post("/edit/:id", PROTECTED, update);
router.post("/:id/comment", PROTECTED, leaveComment);

export default router;
