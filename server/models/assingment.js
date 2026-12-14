import mongoose, { Mongoose } from "mongoose";

const assignmentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200,
        },

        subject: {
            type: String,
            required: true,
        },

        classGrade: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Class"
        },

        description: {
            type: String,
            required: true,
        },

        instructions: {
            type: String,
            default: "",
        },

        dueDate: {
            type: String,
            required: true,
        },

        totalMarks: {
            type: Number,
            min: 0,
        },

        attachment: {
            fileName: String,
            fileUrl: String,
            fileType: String,
            fileSize: Number,
        },

        isPublished: {
            type: Boolean,
            default: false,
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Teacher", // teacher
            required: true,
        },

    },
    { timestamps: true }
);

const assingment = mongoose.model("Assignment", assignmentSchema);
export default assingment