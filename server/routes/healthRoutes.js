import express from 'express';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';
import { healthController } from '../controllers/healthController.js';
const healthRouter = express.Router()


healthRouter.get('/', protect, authorizeRoles("admin", "teacher"), healthController)

export default healthRouter;