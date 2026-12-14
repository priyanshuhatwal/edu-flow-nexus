import Student from "../models/Student.js";
import User from "../models/User.js";

export const getStudentsDetails = async (req, res) => {
  try {
    const students = await Student.find()
      .populate({
        path: "user",
        select: "name phone email role", // populate only required fields
      });

    if (students.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Students not found",
      });
    }

    res.status(200).json({
      success: true,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};