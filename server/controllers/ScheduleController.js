import Schedule from "../models/Schedule.js";

/**
 * @desc    Create new schedule
 * @route   POST /api/schedules
 */
export const createSchedule = async (req, res) => {
  try {
    const {
      teacherId,
      subject,
      room,
      dayOfWeek,
      startTime,
      endTime,
      colorCategory,
      notes
    } = req.body;

    // Validate time logic
    if (startTime >= endTime) {
      return res.status(400).json({
        message: 'Start time must be earlier than end time'
      });
    }

    // Optional: Prevent overlapping schedules for same teacher & day
    const overlappingSchedule = await Schedule.findOne({
      teacherId,
      dayOfWeek,
      $or: [
        {
          startTime: { $lt: endTime },
          endTime: { $gt: startTime }
        }
      ]
    });

    if (overlappingSchedule) {
      return res.status(400).json({
        message: 'Schedule overlaps with an existing class'
      });
    }

    const schedule = await Schedule.create({
      teacherId,
      subject,
      room,
      dayOfWeek,
      startTime,
      endTime,
      colorCategory,
      notes
    });

    res.status(201).json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * @desc    Get all schedules
 * @route   GET /api/schedules
 */
export const getAllSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate('teacherId', 'name email')
      .sort({ dayOfWeek: 1, startTime: 1 });

    res.status(200).json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * @desc    Get schedules by teacher
 * @route   GET /api/schedules/teacher/:teacherId
 */
export const getSchedulesByTeacher = async (req, res) => {
  try {
    const schedules = await Schedule.find({
      teacherId: req.params.teacherId
    }).sort({ dayOfWeek: 1, startTime: 1 });

    res.status(200).json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * @desc    Get single schedule
 * @route   GET /api/schedules/:id
 */
export const getScheduleById = async (req, res) => {
  try {
    const schedule = await Schedule.findById(req.params.id)
      .populate('teacherId', 'name email');

    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    res.status(200).json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * @desc    Update schedule
 * @route   PUT /api/schedules/:id
 */
export const updateSchedule = async (req, res) => {
  try {
    const { startTime, endTime, teacherId, dayOfWeek } = req.body;

    if (startTime && endTime && startTime >= endTime) {
      return res.status(400).json({
        message: 'Start time must be earlier than end time'
      });
    }

    // Check overlapping (exclude current schedule)
    if (startTime && endTime && teacherId && dayOfWeek) {
      const overlappingSchedule = await Schedule.findOne({
        _id: { $ne: req.params.id },
        teacherId,
        dayOfWeek,
        $or: [
          {
            startTime: { $lt: endTime },
            endTime: { $gt: startTime }
          }
        ]
      });

      if (overlappingSchedule) {
        return res.status(400).json({
          message: 'Schedule overlaps with an existing class'
        });
      }
    }

    const updatedSchedule = await Schedule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedSchedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    res.status(200).json(updatedSchedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * @desc    Delete schedule
 * @route   DELETE /api/schedules/:id
 */
export const deleteSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.findByIdAndDelete(req.params.id);

    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    res.status(200).json({ message: 'Schedule deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};