import assingment from "../models/assingment.js";

export const createAssignment = async (req, res) => {
  try {
    const {
      title,
      subject,
      classGrade,
      description,
      instructions,
      dueDate,
      totalMarks,
      isPublished,
    } = req.body;

    const assignmentData = {
      title,
      subject,
      classGrade,
      description,
      instructions,
      dueDate,
      totalMarks,
      isPublished,
      createdBy: req.user.id, // from auth middleware
      school: req.user.schoolId,
    };

    if (req.file) {
      assignmentData.attachment = {
        fileName: req.file.originalname,
        fileUrl: `/uploads/assignments/${req.file.filename}`,
        fileType: req.file.mimetype,
        fileSize: req.file.size,
      };
    }

    const assignment = await assingment.create(assignmentData);

    res.status(201).json({
      success: true,
      message: "Assignment created successfully",
      data: assignment,
    });
  } catch (error) {
    console.error("Create assignment error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create assignment",
    });
  }
};



export const getAllAssignments = async (req, res) => {
  try {
    // Only fetch assignments from logged-in user's school
    const assignments = await assingment
      .find({ school: req.user.schoolId })
      .sort({ createdAt: -1 }); // newest first

    res.status(200).json({
      success: true,
      count: assignments.length,
      data: assignments,
    });
  } catch (error) {
    console.error("Get all assignments error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch assignments",
    });
  }
};


export const getSingleAssignment = async (req, res) => {
  try {
    const { id } = req.params;

    const assignment = await assingment.findOne({
      _id: id,
      school: req.user.schoolId, // ensure same school
    });

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.status(200).json({
      success: true,
      data: assignment,
    });
  } catch (error) {
    console.error("Get single assignment error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch assignment",
    });
  }
};