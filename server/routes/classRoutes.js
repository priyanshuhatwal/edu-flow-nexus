import express from "express";
import {
  createClass,
  getAllClasses,
  getSingleClass,
  getClassWithStudents,
  deleteSingleClass,
  assignClassTeacher
} from "../controllers/ClassControllers.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const classRouter = express.Router();


classRouter.post(
  "/create-class",
  protect,
  authorizeRoles("admin", "staff"),
  createClass
);
classRouter.get(
  "/classes-with-students",
  protect,
  authorizeRoles("admin", "staff"),
  getClassWithStudents
);

classRouter.get(
  "/all-classes",
  protect,
  authorizeRoles("admin", "staff"),
  getAllClasses
);
classRouter.get(
  "/class/:id",
  protect,
  authorizeRoles("admin", "staff", 'teacher'),
  getSingleClass
);
classRouter.delete(
  "/:id",
  protect,
  authorizeRoles("admin", "staff"),
  deleteSingleClass
);

classRouter.put('/:id/classTeacher', protect, authorizeRoles('admin', 'staff'), assignClassTeacher)

export default classRouter;
