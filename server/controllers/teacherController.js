import mongoose from "mongoose";
import Teacher from "../models/Teacher.js";
import ClassModel from "../models/Class.js";
import Student from '../models/Student.js'
import assingmentTeacher from "../models/AssignTeacher.js";
export const getMyClass = async (req, res) => {
  try {
    const { teacherId } = req.params;

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(teacherId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid teacher id",
      });
    }

    const teacher = await Teacher.findById(teacherId)
      .populate("assignedClass");

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    if (!teacher.assignedClass) {
      return res.status(404).json({
        success: false,
        message: "No class assigned to this teacher",
      });
    }

    res.status(200).json({
      success: true,
      class: teacher.assignedClass,
    });
  } catch (error) {
    console.error("Error fetching teacher class:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};



export const getClassasTeacher = async (req, res) => {
  try {
    const findClassTeacher = await ClassModel.findOne({ teacher });
    if (!findClassTeacher) {
      return res.status(404).json({
        success: false,
        message: "No teachers found with assigned classes",
      });
    }
    res.status(200).json({ success: true, teachers: findClassTeacher });
  } catch (error) {
    console.error("Error fetching teachers with classes:", error);
    res.status(500).json({
      success: false,
      error
    });
  }
};



export const offlineMode = async (req, res) => {
  try {

    res.status(200).json({ success: true, message: "Offline mode activated" });
  }
  catch (error) {
    console.error("Error activating offline mode:", error);
    res.status(500).json({
      success: false,
      error
    });
  }
};

export const onlineMode = async (req, res) => {
  try {

  }
  catch (error) {
    console.error("Error activating offline mode:", error);
    res.status(500).json({
      success: false,
      error
    });
  }
}


export const getAttendance = async (req, res) => {
  try {

  }
  catch (error) {
    console.error("Error activating offline mode:", error);
    res.status(500).json({
      success: false,
      error
    });
  }
}



export const getTeacherStats = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ user: req.user._id })
      .populate("assignedClass")

    const totalStudents = await Student.find();





    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: teacher,
      totalStudents: totalStudents.length
    });

  } catch (error) {
    console.error("Get Teacher Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getMyStudents = async (req, res) => {
  try {
    const teacherUserId = req.user.id;


    const teacher = await Teacher.findOne({ user: teacherUserId });

    if (!teacher) {
      return res.status(404).json({
        message: "Teacher not found"
      });
    }

    const students = await Student.find({
      classId: { $in: teacher.assignedClass }
    }).populate('user').populate('classId');

  


    res.status(200).json({
      success: true,
      students
    });




  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}


//get Single Student
export const getSingleStudent = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Fetch student and populate related fields
    const student = await Student.findById(id)
      .populate('user') // Optionally limit fields for security
      .populate('classId');

    // 2. Check if student exists
    if (!student) {
      return res.status(404).json({ 
        success: false, 
        message: "Student not found" 
      });
    }

    // 3. Send successful response
    res.status(200).json({ 
      success: true, 
      data: student 
    });

  } catch (error) {
    // Handle potential CastError (invalid MongoDB ID format)
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid Student ID format" 
      });
    }

    res.status(500).json({ 
      success: false, 
      message: "Server Error: " + error.message 
    });
  }
};


export const getClassOfTeacher = async (req, res) => {
  try {

    const getClass = await assingmentTeacher.find().populate('classId')
    res.status(200).json({success: true, getClass})
    console.log(getClass);
    
  } catch (error) {
    console.error(error)
  }
}   