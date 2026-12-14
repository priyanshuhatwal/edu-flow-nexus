import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema({
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: String,
    required: [true, 'Subject name is required'],
    trim: true
  },
  room: {
    type: String,
    required: true
  },
  dayOfWeek: {
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    required: true
  },
  startTime: {
    type: String, // Format: "HH:mm" (e.g., "08:00")
    required: true
  },
  endTime: {
    type: String, // Format: "HH:mm"
    required: true
  },
  colorCategory: {
    type: String,
    default: 'blue', // For frontend Tailwind mapping
    // enum: ['blue', 'purple', 'amber', 'green', 'rose']
  },
  notes: String
}, { timestamps: true });

const Schedule = mongoose.model('Schedule', scheduleSchema);

export default Schedule