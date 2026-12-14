import { configDotenv } from 'dotenv';
configDotenv()
import express from 'express'


import path from "path";
import { fileURLToPath } from "url";

import connectDb from './config/db.js';
import logger from './config/logger.js';
import helmet from 'helmet'
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js'
import adminRouter from './routes/adminRoutes.js';
import userRouter from './routes/userRoutes.js';
import dashboardRouter from './routes/dashboardRoutes.js';
import classRouter from './routes/classRoutes.js';
import SubjectRoutes from './routes/subjectRoutes.js'
import attandanceRouter from './routes/attendanceRoutes.js';
import teacherRouter from './routes/teacherRoutes.js';
import Studentrouter from './routes/studentRouter.js';
import feeRouter from './routes/feeRouter.js';
import assingmentRoute from './routes/assignmentRoutes.js';
import healthRouter from './routes/healthRoutes.js';
import scheduleRouter from './routes/scheduleRouter.js';
import marksRouter from './routes/marksRoutes.js';
import assignTeacherRouter from './routes/assignTeacherRoutes.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import cors from 'cors'
const app = express()
const port = process.env.PORT;



// Serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

connectDb()
app.use(express.json())

app.use(morgan())
app.use(helmet())

app.use(cors())






//Routes
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRouter)
app.use('/api/users', userRouter)
app.use('/api/dashboard', dashboardRouter)
app.use('/api/classes', classRouter);
app.use('/api/subject', SubjectRoutes);
app.use('/api/attendance', attandanceRouter);
app.use('/api/teachers', teacherRouter);
app.use('/api/students', Studentrouter);
app.use('/api/fees', feeRouter);
app.use('/api/health', healthRouter);
app.use('/api/assingment', assingmentRoute);
app.use('/api/schedules', scheduleRouter);
app.use('/api/marks', marksRouter);
app.use('/api/assign', assignTeacherRouter);






app.listen(port, () => {
    logger.info(`server running port at ✅http://localhost:${port}`);
});
