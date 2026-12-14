import express from "express";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import { getStudentsDetails } from "../controllers/studentController.js";

const Studentrouter = express.Router();

Studentrouter.get(
  "/getstudentDetails",
  protect,
  authorizeRoles("admin", "teacher"),
  getStudentsDetails
);

export default Studentrouter;