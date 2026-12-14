import AssignmentTeacher from "../models/AssignTeacher.js";

export const assignTeacherController = async (req, res) => {
  try {
    const { classId, periodNumber, teacherId, time } = req.body;

    console.log("Incoming Data:", req.body);

    // ✅ Validate input
    if (!classId || !periodNumber || !teacherId || !time) {
      return res.status(400).json({
        success: false,
        message: "classId, periodNumber and teacherId are required",
      });
    }


    const timetable = await AssignmentTeacher.create({ classId, teacherId, periodNumber, time })

    return res.status(200).json({
      success: true,
      message: "Teacher assigned successfully",
      data: timetable,
    });

  } catch (error) {
    console.error("Assign Teacher Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};