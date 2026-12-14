import express from 'express';
import { createTeacher, createStudent } from '../controllers/adminController.js';

import { authorizeRoles, protect } from '../middlewares/authMiddleware.js';


const adminRouter = express.Router();

adminRouter.post('/create-teacher', protect, authorizeRoles('admin') , createTeacher);
adminRouter.post('/create-student', protect, authorizeRoles('admin', "staff", 'teacher') ,createStudent)




export default adminRouter;