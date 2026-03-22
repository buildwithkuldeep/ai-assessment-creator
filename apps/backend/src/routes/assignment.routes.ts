import express from "express";
import { createAssignment } from "../controllers/assignment.controller";
import { upload } from "../middlewares/upload";

const router = express.Router();

router.post("/create", upload.single("file"), createAssignment);

export default router;