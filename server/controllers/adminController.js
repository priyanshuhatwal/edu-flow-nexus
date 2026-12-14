import User from "../models/User.js";
import student from "../models/Student.js";
import Teacher from "../models/Teacher.js";
import bcrypt from "bcryptjs";
import Classmodel from "../models/Class.js";
import { nanoid } from 'nanoid'
// Create Teacher (FIXED)
export const createTeacher = async (req, res) => {
  try {
    let {
      name,
      email,
      password,
      subject,
      qualification,
      experienceYears,
      salary,
      Phone,
      address,
      gender,
      dob,
      expertise,
    } = req.body;

    // normalize email
    email = email.toLowerCase().trim();

    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({
        success: false,
        message: "Teacher already exists",
      });
    }

    // ❌ NO bcrypt.hash here
    // ✅ pass plain password
    const user = await User.create({
      name,
      email,
      password, // 👈 PLAIN PASSWORD
      role: "teacher",
    });


    Math.floor(1000 + Math.random() * 9000);
    //Create a Employee ID
    const emId = email.split("@")[0];
    const randomeId = `${emId}${qualification}${Math.floor(1000 + Math.random() * 9000)}`;

    await Teacher.create({
      user: user._id,
      subject,
      qualification,
      experienceYears,
      employeeId: randomeId,
      salary,
      Phone,
      address,
      gender,
      dob,
      expertise,
      joiningDate: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Teacher created successfully",
      credentials: {
        email,
        password, // admin ko pata ho
      },
    });
  } catch (error) {
    console.error("Create Teacher Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//create student
export const createStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      admissionNumber,
      password,
      className,
      section,
      rollNumber,
      dob,
      gender,
      guardian,
      address,
      admissionDate,
      guardianContact,
      classId,
    } = req.body;

    /* =====================
       VALIDATIONS
    ====================== */
    if (!classId) {
      return res.status(400).json({ message: "Class is required" });
    }

    const classExists = await Classmodel.findById(classId);
    if (!classExists) {
      return res.status(400).json({ message: "Class Not Found" });
    }

    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "Student already exists" });
    }

    /* =====================
       CREATE USER
    ====================== */
    const hashedPassword = await bcrypt.hash(password || "student123", 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "student",
    });

    /* =====================
       CREATE STUDENT
    ====================== */
    const newStudent = await student.create({
      user: user._id,
      admissionNumber,
      className,
      section,
      rollNumber,
      dob,
      gender,
      guardian,
      address,
      admissionDate,
      guardianContact,
      classId,
    });

    /* =====================
       SEAT ASSIGNMENT
    ====================== */
    let seatAssigned = false;

    classExists.seatLayout = classExists.seatLayout.map((row) =>
      row.map((seat) => {
        if (seat.studentId) return seat;

        if (!seatAssigned) {
          seatAssigned = true;
          return {
            ...seat,
            studentId: user._id.toString(),
          };
        }
        return seat;
      })
    );

    await classExists.save();

    /* =====================
       RESPONSE
    ====================== */
    res.status(201).json({
      success: true,
      message: "Student created successfully",
      student: {
        id: newStudent._id,
        name,
        email,
        className,
        section,
        rollNumber,
        gender,
        admissionNumber,
      },
    });
  } catch (error) {
    console.error("Create Student Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//create Payment
export const createPayment = async (req, res) => {
  try {

  } catch (error) {
    console.error("Create Payment Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
