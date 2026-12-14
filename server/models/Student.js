import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    admissionNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // ✅ FIXED: classId instead of className
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },

    section: {
      type: String,
      trim: true,
    },

    rollNumber: {
      type: String,
      required: true,
      trim: true,
    },

    dob: {
      type: Date,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Male",
    },

    // ✅ FIXED: guardian object mapping
    guardian: {
      name: {
        type: String,
        trim: true,
      },
      phone: {
        type: String,
        trim: true,
      },
    },


    guardianContact: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
    },

    admissionDate: {
      type: Date,
      default: Date.now,
    },

    transport: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transport",
    },

    extra: {
      type: mongoose.Schema.Types.Mixed,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
