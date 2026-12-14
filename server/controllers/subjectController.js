import Subject from "../models/Subject.js";
import ClassModel from "../models/Class.js";

//create Subject
export const createSubject = async (req, res) => {
  try {
    const {
      name,
      description,
      classId,
      boards,
      periodsPerWeek,
      defaultSchedule,
      totalMarks,
      passingMarks,
      gradingType,
      unitName,
      chapters,
      title,
      resoursetype,
    } = req.body;

    // Auto generate subject code
    const code = `${name}-${boards}`.toUpperCase();

    // Check if subject already exists
    const subjectExists = await Subject.findOne({ code });

    if (subjectExists) {
      return res
        .status(400)
        .json({ success: false, message: "Subject already exists!" });
    }

    const newSubject = await Subject.create({
      name,
      description,
      boards,
      periodsPerWeek,
      defaultSchedule,
      classId,
      totalMarks,
      passingMarks,
      gradingType,
      unitName,
      chapters,
      title,
      resoursetype,
      code,
    });

    res.status(200).json({ success: true, newSubject });
  } catch (error) {
    res
      .status(500)
      .json({ sucess: false, message: "Subject Creation failed!", error });
  }
};

//getAllSubject
export const getAllSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find();

    if (!subjects) {
      return res
        .status(400)
        .json({ sucess: false, message: "Subjects not found." });
    }

    res.status(200).json({ success: true, subjects });
  } catch (error) {
    res.status(500).json({ sucess: false, error });
  }
};

//getSingleSubject
export const getSingleSubject = async (req, res) => {
  try {
    const { id } = req.params;

    const subject = await Subject.findById(id);

    if (!subject) {
      return res
        .status(400)
        .json({ success: false, message: "Subject not found." });
    }

    res.status(200).json({ success: true, subject });
  } catch (error) {
    res.status(500).json({ sucess: false, error });
  }
};

// UPDATE SUBJECT
export const updateSubject = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      classId,
      boards,
      periodsPerWeek,
      defaultSchedule,
      totalMarks,
      passingMarks,
      gradingType,
      unitName,
      chapters,
      title,
      resoursetype,
    } = req.body;

    // Auto-generate subject code when editing name/board
    const code = `${name}-${boards}`.toUpperCase();

    const updatedSubject = await Subject.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedSubject) {
      return res
        .status(404)
        .json({ success: false, message: "Something is worng!" });
    }

    res.status(200).json({ success: true, updatedSubject });
  } catch (error) {
    console.error("Update subject error:", error);
    res.status(500).json({ success: false, message: "Update failed!", error });
  }
};

// DELETE SUBJECT
export const deleteSubject = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Subject.findByIdAndDelete(id);

    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Subject not found!" });
    }

    res
      .status(200)
      .json({ success: true, message: "Subject deleted successfully!" });
  } catch (error) {
    console.error("Delete subject error:", error);
    res.status(500).json({ success: false, message: "Delete failed!", error });
  }
};
