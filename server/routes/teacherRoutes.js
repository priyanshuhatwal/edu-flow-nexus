import express from "express";
import { getMyClass, getClassasTeacher, getTeacherStats, getMyStudents, getSingleStudent } from "../controllers/teacherController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import { getClassOfTeacher } from "../controllers/teacherController.js";
const teacherRouter = express.Router();

teacherRouter.get(
  "/getClass/:teacherId",
  protect,
  authorizeRoles("admin"),
  getMyClass
);
teacherRouter.get(
  "/getClassasTeacher/:teacherId",
  protect,
  authorizeRoles("admin"),
  getClassasTeacher
);
teacherRouter.get(
  "/getTeacherStats",
  protect,
  authorizeRoles("admin", "teacher"),
  getTeacherStats
);
teacherRouter.get(
  "/getMyStudents",
  protect,
  authorizeRoles("admin", "teacher"),
  getMyStudents
);
teacherRouter.get(
  "/getSingleStudent/:id",
  protect,
  authorizeRoles("admin", "teacher"),
  getSingleStudent
);
teacherRouter.get(
  "/getClassTeacher",
  protect,
  authorizeRoles("admin", "teacher"),
  getClassOfTeacher
);

export default teacherRouter;

