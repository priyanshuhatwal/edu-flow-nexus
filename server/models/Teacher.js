import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    profileImage: { type: String, default: "" },
    subject: {
      type: String,
      required: true
    },
    qualification: { type: String },
    gender: { type: String, enum: ["Male", "Female", "Other"], default: "Male" },
    experienceYears: { type: Number, default: 0 },
    joiningDate: { type: Date, default: Date.now },
    salary: { type: Number },
    Phone: { type: String },
    address: { type: String },
    extra: { type: mongoose.Schema.Types.Mixed },
    dob: { type: Date, required: true },
    expertise: { type: String, required: true },
    employeeId: { type: String, required: true }

  },
  { timestamps: true }
);



// Export
const Teacher = mongoose.models.Teacher || mongoose.model("Teacher", teacherSchema);
export default Teacher;
