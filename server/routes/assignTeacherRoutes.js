import express from 'express';
import { assignTeacherController } from "../controllers/assignTeacherController.js";

import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const assignTeacherRouter = express.Router();


assignTeacherRouter.post("/assignTeacher", protect, authorizeRoles("admin"), assignTeacherController)

export default assignTeacherRouter
