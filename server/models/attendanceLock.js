import mongoose from "mongoose";

const attendanceLockSchema = new mongoose.Schema(
    {
        classId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Class",
            required: true,
        },

        date: {
            type: Date,
            required: true,
        },

        session: {
            type: String,
            type: String,
            enum: ["MORNING", "AFTERNOON", "FULLDAY"],
            default: "FULLDAY",
        },

        isLocked: {
            type: Boolean,
            default: true, // 🔒 locked by default
        },

        lockedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User", // admin
        },
    },
    { timestamps: true }
);

/* ✅ Prevent duplicate lock entries */
attendanceLockSchema.index(
    { classId: 1, date: 1, session: 1 },
    { unique: true }
);

export default mongoose.model("AttendanceLock", attendanceLockSchema);