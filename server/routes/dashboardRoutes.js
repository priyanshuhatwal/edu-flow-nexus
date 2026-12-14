import express from 'express'
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js'
import { admin_getStats, teacher_getStats } from '../controllers/dashboardController.js';
const dashboardRouter = express.Router()


dashboardRouter.get('/adminDash/stats', protect, authorizeRoles('admin'), admin_getStats);


dashboardRouter.get('/teacher/stats', protect, authorizeRoles('admin', 'teacher'), teacher_getStats);

export default dashboardRouter