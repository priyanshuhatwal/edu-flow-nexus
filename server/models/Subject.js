import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, trim: true, unique: true },
    description: { type: String },
   
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },

    academicYear: { type: String, default: "2025-26" },
    boards: { type: String, enum: ["CBSE", "RBSE"], default: "CBSE" },

    teachers: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
    periodsPerWeek: { type: Number },
    defaultSchedule: {
      type: String,
      enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      default: "Mon",
    },

    // Exam Structure
    totalMarks: { type: Number, default: 100 },
    passingMarks: { type: Number, default: 33 },
    gradingType: {
      type: String,
      enum: ["MARKS", "GRADE", "BOTH"],
      default: "MARKS",
    },

    // Syllabus – FIXED STRUCTURE  
    chapters: {
      chapterNumber: { type: Number },
      chapterName: { type: String },
    },

    // Resources
    title: { type: String },

    resourcetype: {
      type: String,
      enum: ["PDF", "VIDEO", "IMAGE"],
      default: "VIDEO",
    },

    url: { type: String },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },

    extra: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default mongoose.models.Subject ||
  mongoose.model("Subject", subjectSchema);
