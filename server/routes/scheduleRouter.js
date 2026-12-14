import express from 'express';
import {
  createSchedule,
  getAllSchedules,
  getSchedulesByTeacher,
  getScheduleById,
  updateSchedule,
  deleteSchedule
} from '../controllers/ScheduleController.js';

const scheduleRouter = express.Router();

scheduleRouter.post('/', createSchedule);
scheduleRouter.get('/', getAllSchedules);
scheduleRouter.get('/teacher/:teacherId', getSchedulesByTeacher);
scheduleRouter.get('/:id', getScheduleById);
scheduleRouter.put('/:id', updateSchedule);
scheduleRouter.delete('/:id', deleteSchedule);

export default scheduleRouter;