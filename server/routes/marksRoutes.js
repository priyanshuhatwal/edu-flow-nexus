import express from 'express'
const marksRouter =  express.Router()
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';
import { addMarks } from '../controllers/MarksController.js';
marksRouter.post('/addMark', protect, authorizeRoles("teacher"), addMarks)

export default marksRouter;