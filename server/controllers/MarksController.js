import marksModel from "../models/Marks.js";

// Add Marks
export const addMarks = async (req, res) => {
  try {
    const { student, teacher, semester, examMode, subjects } = req.body;

    const existing = await marksModel.findOne({ student, semester });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Marks already exist for this student in this semester"
      });
    }

    const marks = new marksModel({
      student,
      teacher, 
      semester,
      examMode,
      subjects
    });

    await marks.save();

    res.status(201).json({
      success: true,
      message: "Marks added successfully",
      data: marks
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};