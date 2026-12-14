import express from "express";
import {
  createSubject,
  getAllSubjects,
  getSingleSubject,
  updateSubject,
  deleteSubject
} from "../controllers/subjectController.js";

import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const subjectRoutes = express.Router();

// Routes
subjectRoutes.post(
  "/create-subject",
  protect,
  authorizeRoles("admin", "staff"),
  createSubject
);

subjectRoutes.get(
  "/all-subjects",
  protect,
  authorizeRoles("admin", "staff"),
  getAllSubjects
);

subjectRoutes.get(
  "/subject/:id",
  protect,
  authorizeRoles("admin", "staff"),
  getSingleSubject
);

subjectRoutes.put(
  "/update/:id",
  protect,
  authorizeRoles("admin", "staff"),
  updateSubject
);
subjectRoutes.delete("/:id", protect, authorizeRoles("admin", "staff"), deleteSubject);

export default subjectRoutes;
