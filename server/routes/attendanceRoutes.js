// routes/attendance.js
import express from "express";
import {
  recordBatchAttendance,
  viewAttendance,
  toggleAttendanceLock,
  editAttendance,
  markAttendance
} from "../controllers/attendanceController.js";

import { protect, authorizeRoles } from "../middlewares/authMiddleware.js"; 

const attendanceRouter = express.Router();

attendanceRouter.post(
  "/record-batch",
  protect,
  authorizeRoles("admin", "teacher", "staff"),
  recordBatchAttendance
);

attendanceRouter.get(
  "/view-attendance",
  protect,
  authorizeRoles("admin", "teacher"),
  viewAttendance
);

// 🔒 FIXED: GET ❌ → POST ✅
attendanceRouter.post(
  "/toggle-lock",
  protect,
  authorizeRoles("admin"),
  toggleAttendanceLock
);

attendanceRouter.put(
  "/edit/:id",
  protect,
  authorizeRoles("admin"),
  editAttendance
);
attendanceRouter.post(
  "/markAttendance",
  protect,
  authorizeRoles("teacher"),
  markAttendance
);

export default attendanceRouter;
