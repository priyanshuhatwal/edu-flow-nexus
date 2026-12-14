import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      
    },

    section: {
      type: String,
      default: ""
    },

    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      default: null   // null → daily attendance
    },

    date: {
      type: Date,
      required: true
    },

    session: {
      type: String,
      enum: ["MORNING", "AFTERNOON", "FULLDAY"],
      default: "FULLDAY"
    },

    status: {
      type: String,
      enum: ["OPEN", "LOCKED"],
      default: "OPEN"
    },

    // ---------------------------------------------
    // SIMPLE STUDENT ATTENDANCE
    // ---------------------------------------------
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
    
    },

    attendanceStatus: {
      type: String,
      enum: ["present", "absent", "late", "excused", "holiday"],
      required: true
    },

    note: String,

    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);


attendanceSchema.index(
  { classId: 1, date: 1, session: 1, studentId: 1 },
  { unique: true }
);


export default mongoose.models.Attendance ||
  mongoose.model("Attendance", attendanceSchema);