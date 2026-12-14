import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: true
  },
  classTeacher : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "Teacher"
  },
  section: {
    type: String,
    trim: true
  },
  code: {
    type: String,
    trim: true,
    unique: true
  },
  subjects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject"
  }],
  floor: {
    type: Number,
    default: 0   // ✔ FIXED HERE
  },
  medium: {
    type: String,
    enum: ["English", "Hindi", "Bingual"],
    default: "English"
  },
  classType: {
    type: String,
    enum: ["Regular", "Smart Class", "Lab"],
    default: "Regular"
  },
  shift: {
    type: String,
    enum: ["Morning", "Evening"],
    default: "Morning"
  },
  timing: {
    type: String,
    default: "09:00 AM - 12:00 PM"
  },
  totalSeats: {
    type: Number,
    default: 0
  },
  classCode: {
    type: String,
    trim: true,
    required: true
  },
  seatLayout: {
    type: Array
  },
  extra: {
    type: mongoose.Schema.Types.Mixed
  },
});

const ClassModel =
  mongoose.models.Class || mongoose.model("Class", classSchema);

export default ClassModel;
