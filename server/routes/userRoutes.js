import express from "express";
import { getAllTeachers, getAllStudents, updateTeacher, deleteUser, getSingleTeacher, getSingleStudent, updateStudent,getstudentsbyclassId } from "../controllers/userController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const userRouter = express.Router();


userRouter.get('/teachers', protect, authorizeRoles('admin'), getAllTeachers);

userRouter.get('/teachers/:id', protect, authorizeRoles('admin'), getSingleTeacher);

userRouter.get('/students', protect, authorizeRoles("admin", "staff"), getAllStudents)

userRouter.put('/teacher/:id', protect, authorizeRoles('admin'), updateTeacher)

userRouter.get('/student/:id', protect, authorizeRoles('admin'), getSingleStudent);

userRouter.put('/student/:id', protect, authorizeRoles('admin'), updateStudent)

userRouter.delete('/userdelete/:id', protect, authorizeRoles('admin'), deleteUser)

userRouter.get('/studentsbyId', protect, authorizeRoles('admin'), getstudentsbyclassId);



export default userRouter;