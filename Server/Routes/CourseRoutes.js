import express from "express";
import { createCourse, updateCourse, getCourses, getCourse, deleteCourse } from "../Controllers/CourseController.js";
import upload from "../Upload.js";

const router = express.Router();

router.post("/", upload.single("media"), createCourse);
router.put("/:id", upload.single("media"), updateCourse);
router.get("/", getCourses);
router.get("/:id", getCourse);
router.delete("/:id", deleteCourse);

export default router;
