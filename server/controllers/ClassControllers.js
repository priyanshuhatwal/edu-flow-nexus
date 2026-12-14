import ClassModel from "../models/Class.js";
import student from "../models/Student.js";
import mongoose from "mongoose";
// Create Class
export const createClass = async (req, res) => {
  try {
    const {
      name,
      section,
      subjects,
      floor,
      medium,
      classType,
      shift,
      timing,
      totalSeats,

    } = req.body;

    console.log(req.body);


    const totalSeat = Number(totalSeats);


    // Validate subjects (remove "", null, undefined)
    let validSubjects = [];
    if (subjects && Array.isArray(subjects)) {
      validSubjects = subjects.filter((s) =>
        mongoose.Types.ObjectId.isValid(s)
      );
    }

    // generate classCode
    const classCode = `${name}${section}`.toUpperCase();

    const existsClass = await ClassModel.findOne({ classCode });
    if (existsClass) {
      return res
        .status(400)
        .json({ success: false, message: "Class already exists" });
    }

    // seat layout
    let seatLayout = [];
    let columns = 5;
    let rows = Math.ceil(totalSeat / columns);

    for (let r = 0; r < rows; r++) {
      seatLayout.push(Array(columns).fill(0));
    }

    const newClass = await ClassModel.create({
      name,
      section,
      subjects: validSubjects,
      floor,
      medium,
      classType,
      shift,
      timing,
      totalSeats: totalSeat,
      classCode,
      seatLayout,

    });

    res.status(200).json({
      success: true,
      message: "Class Created",
      newClass,
    });

  } catch (error) {
    console.log("🔥 CREATE CLASS ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Class Creation failed!",
      error: error.message,
    });
  }
};





//getAllClasses
export const getAllClasses = async (req, res) => {
  try {

    const findAllClass = await ClassModel.find();

    res.status(200).json({ success: true, findAllClass })

  } catch (error) {
    res.status(500).json({ success: false, message: "Get all classes failed" });
  }
};

//getsingleClass
export const getSingleClass = async (req, res) => {
  try {
    const { id } = req.params;

    const findClass = await ClassModel.findById(id).populate({
      path: "classTeacher",
      populate: {
        path: "user",
        model: "User"
      }
    });

    if (!findClass) {
      return res.status(400).json({ success: false, message: "Class not found" })
    }

    res.status(200).json({ success: true, findClass })

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};




// Get classes which have students
export const getClassWithStudents = async (req, res) => {
  try {
    const classes = await ClassModel.aggregate([
      {
        $lookup: {
          from: "students",
          localField: "_id",
          foreignField: "classId",
          as: "students",
        },
      },
      {
        // keep only classes which have at least 1 student
        $match: {
          "students.0": { $exists: true },
        },
      },
      {
        // remove students array if not needed
        $project: {
          students: 0,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      classes, // 👈 VERY IMPORTANT
    });
  } catch (error) {
    console.error("getClassWithStudents error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const deleteSingleClass = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Validate ID
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Class ID is required",
      });
    }

    // 2️⃣ Find & delete
    const deletedClass = await ClassModel.findByIdAndDelete(id);

    // 3️⃣ If class not found
    if (!deletedClass) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    // 4️⃣ Success response
    return res.status(200).json({
      success: true,
      message: "Class deleted successfully",
      data: deletedClass,
    });

  } catch (error) {
    console.error("Delete class error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


export const assignClassTeacher = async (req, res) => {
  try {

    const { teacherId } = req.body;

    const updateClass = await ClassModel.findByIdAndUpdate(req.params.id, { classTeacher: teacherId }, { new: true }).populate({
      path: "classTeacher",
      populate: {
        path: "user",
        model: "User"
      }
    })

    if (!updateClass) {
      return res.status(400).json({ success: false, message: "Not Assign ClassTeacher." })
    }

    res.status(201).json({ success: true, updateClass, message: "Teacher Assigned Successfully." });


  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}


