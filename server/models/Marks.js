import mongoose from "mongoose";

const subjectMarkSchema = new mongoose.Schema({
  subjectName: {
    type: String,
    required: true
  },
  courseCode: {
    type: String,
    required: true
  },
  marks: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  }
});

const marksSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher"
    },

    semester: {
      type: String,
      required: true
    },

    examMode: {
      type: String,
      enum: ["exam", "internal"],
      default: "exam"
    },

    subjects: [subjectMarkSchema],

    totalMarks: {
      type: Number
    },

    averageMarks: {
      type: Number
    }
  },
  { timestamps: true }
);


const marksModel = mongoose.model("Marks", marksSchema);

export default marksModel