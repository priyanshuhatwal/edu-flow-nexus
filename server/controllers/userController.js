import User from "../models/User.js";
import Teacher from "../models/Teacher.js";
import Student from "../models/Student.js";
import mongoose from "mongoose";
import ClassModel from "../models/Class.js";

//Get all teachers (with pagination + search)
export const getAllTeachers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const skip = (page - 1) * limit;

    const teachers = await User.aggregate([
      {
        $match: {
          role: "teacher",
          name: { $regex: search, $options: "i" },
        },
      },
      {
        $lookup: {
          from: "teachers", // Teacher collection
          localField: "_id", // user._id (User collection)
          foreignField: "user", // Teacher schema field
          as: "details",
        },
      },
      {
        $unwind: {
          path: "$details",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          password: 0,
          "details.__v": 0,
          "details.createdAt": 0,
          "details.updatedAt": 0,
        },
      },
      { $skip: skip },
      { $limit: Number(limit) },
    ]);

    const total = await User.countDocuments({
      role: "teacher",
      name: { $regex: search, $options: "i" },
    });

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      teachers,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//get all students
export const getAllStudents = async (req, res) => {
  try {
    const { page = 1, limit = 10, className = "", search = "" } = req.query;
    const skip = (page - 1) * limit;

    const students = await User.aggregate([
      {
        $match: {
          role: "student",
          name: { $regex: search, $options: "i" },
        },
      },
      {
        $lookup: {
          from: "students",
          localField: "_id",
          foreignField: "user",
          as: "details",
        },
      },
      {
        $unwind: {
          path: "$details",
          preserveNullAndEmptyArrays: true,
        },
      },

      // 🔥 LOOKUP CLASS DETAILS
      {
        $lookup: {
          from: "classes",
          localField: "details.class", // student.class
          foreignField: "_id",
          as: "classDetails",
        },
      },
      {
        $unwind: {
          path: "$classDetails",
          preserveNullAndEmptyArrays: true,
        },
      },

      // 🔍 OPTIONAL: FILTER BY CLASS NAME
      ...(className
        ? [
            {
              $match: {
                "classDetails.name": {
                  $regex: className,
                  $options: "i",
                },
              },
            },
          ]
        : []),

      {
        $project: {
          password: 0,
          "details.__v": 0,
          "details.createdAt": 0,
          "details.updatedAt": 0,
          "classDetails.__v": 0,
          "classDetails.createdAt": 0,
          "classDetails.updatedAt": 0,
        },
      },
      { $skip: skip },
      { $limit: Number(limit) },
    ]);

    const total = await User.countDocuments({
      role: "student",
      name: { $regex: search, $options: "i" },
    });

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      students,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// get Single Teacher
export const getSingleTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    const teacher = await User.aggregate([
      {
        $match: {
          _id: new mongoose.Types.ObjectId(id),
          role: "teacher",
        },
      },
      {
        $lookup: {
          from: "teachers",
          localField: "_id",
          foreignField: "user",
          as: "details",
        },
      },
      {
        $unwind: {
          path: "$details",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          password: 0,
          "details.__v": 0,
          "details.createdAt": 0,
          "details.updatedAt": 0,
        },
      },
    ]);

    if (!teacher || teacher.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Teacher not found" });
    }

    res.status(200).json({
      success: true,
      teacher: teacher[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//get Single Student
export const getSingleStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await User.aggregate([
      {
        $match: {
          _id: new mongoose.Types.ObjectId(id),
          role: "student",
        },
      },
      {
        $lookup: {
          from: "students",
          localField: "_id",
          foreignField: "user",
          as: "details",
        },
      },
      {
        $unwind: {
          path: "$details",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          password: 0,
          "details.__v": 0,
          "details.createdAt": 0,
          "details.updatedAt": 0,
        },
      },
    ]);

    if (!student || student.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "student not found" });
    }

    res.status(200).json({
      success: true,
      student: student[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// update teacher information
export const updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, subject, qualification } = req.body;

    const user = await User.findById(id);

    if (!user || user.role !== "teacher") {
      return res.status(404).json({ message: "Teacher not found" });
    }

    user.name = name || user.name;
    user.email = email || user.email;

    await user.save();

    await Teacher.findOneAndUpdate(
      { user: user._id },
      { subject, qualification },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Teacher updated successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Student Information
export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      email,
      gender,
      phone,
      admissionNumber,
      rollNumber,
      section,
      guardianName,
      guardianContact,
      address,
      joiningDate,
    } = req.body;

    // 1️⃣ CHECK USER EXISTS & IS STUDENT
    const user = await User.findById(id);

    if (!user || user.role !== "student") {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    // 2️⃣ UPDATE USER BASIC DETAILS
    user.name = name || user.name;
    user.email = email || user.email;

    await user.save();

    // 3️⃣ UPDATE STUDENT DETAILS IN STUDENT MODEL
    await student.findOneAndUpdate(
      { user: user._id },
      {
        gender,
        phone,
        admissionNumber,
        rollNumber,
        section,
        guardianName,
        guardianContact,
        address,
        joiningDate,
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getstudentsbyclassId = async (req, res) => {
  try {
    const { classId } = req.query;

    if (!classId || !mongoose.Types.ObjectId.isValid(classId)) {
      return res.status(400).json({
        success: false,
        message: "classId query parameter is required",
      });
    }

    const students = await Student.find({ classId: classId })
      .populate("user", "name _id")
      .populate("classId", "name section");

    res.status(200).json({
      success: true,
      students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//Delete User (soft delete optional)
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Find user
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 2. Delete student model if role = student
    if (user.role === "student") {
      await Student.findOneAndDelete({ user: id });
    }

    // 3. Delete teacher model if role = teacher
    if (user.role === "teacher") {
      await Teacher.findOneAndDelete({ user: id });
    }

    // 4. Delete user record
    await User.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: `${user.role} deleted successfully`,
    });
  } catch (error) {
    console.error("DeleteUser Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
