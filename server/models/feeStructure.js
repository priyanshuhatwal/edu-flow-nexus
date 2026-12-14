import mongoose from "mongoose";

const feeStructureSchema = new mongoose.Schema(
  {
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    amount: {
      type: Number, // ✅ better than String
      required: true,
      min: 0,
    },
    feeType: {
      type: String,
      trim: true,
    },
    feeTime: {
      type: String,
      enum: ["Yearly", "Monthly", "Quarterly"], // ✅ typo fixed
      required: true,
    },
  },
  {
    timestamps: true, // ✅ createdAt, updatedAt
  }
);

const FeeStructure = mongoose.model("FeeStructure", feeStructureSchema);

export default FeeStructure;
