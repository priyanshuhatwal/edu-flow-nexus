import User from "../models/User.js";
import Student from "../models/Student.js";
import Classmodel from "../models/Class.js";
import Attendance from "../models/Attendance.js";
import Teacher from "../models/Teacher.js";
import os from "os";
import { log } from "console";

// ---------------- CPU LOAD FUNCTION ----------------
function getCpuLoad() {
  return new Promise((resolve, reject) => {
    try {
      const cpusStart = os.cpus();
      let idleStart = 0;
      let totalStart = 0;

      cpusStart.forEach((core) => {
        for (let type in core.times) {
          totalStart += core.times[type];
        }
        idleStart += core.times.idle;
      });

      setTimeout(() => {
        const cpusEnd = os.cpus();
        let idleEnd = 0;
        let totalEnd = 0;

        cpusEnd.forEach((core) => {
          for (let type in core.times) {
            totalEnd += core.times[type];
          }
          idleEnd += core.times.idle;
        });

        const idleDiff = idleEnd - idleStart;
        const totalDiff = totalEnd - totalStart;

        const cpuLoad =
          totalDiff === 0
            ? 0
            : Number(((1 - idleDiff / totalDiff) * 100).toFixed(2));

        resolve(cpuLoad);
      }, 1000);
    } catch (error) {
      reject(error);
    }
  });
}

// ================= ADMIN DASHBOARD =================
export const admin_getStats = async (req, res) => {
  try {
    // ---------- USER STATS ----------
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalTeachers = await User.countDocuments({ role: "teacher" });
    const totalAdmins = await User.countDocuments({ role: "admin" });
    const totalStaff = await User.countDocuments({ role: "staff" });

    // ---------- CLASS STATS ----------
    const totalClasses = await Classmodel.countDocuments();

    // ---------- ACTIVE STUDENTS ----------
    const activeStudents = await Student.countDocuments();

    // ---------- RECENT SIGNUPS ----------
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentSignups = await User.countDocuments({
      createdAt: { $gte: sevenDaysAgo },
    });

    // ---------- TODAY ATTENDANCE ----------
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const attendanceDocs = await Attendance.aggregate([
      {
        $match: {
          date: { $gte: todayStart, $lte: todayEnd },
        },
      },
      { $unwind: "$records" },
      {
        $group: {
          _id: "$records.status",
          count: { $sum: 1 },
        },
      },
    ]);

    const attendanceSummary = attendanceDocs.reduce((acc, curr) => {
      acc[curr._id] = curr.count;
      return acc;
    }, {});

    // ---------- SEAT CALCULATION ----------
    const classSeats = await Classmodel.aggregate([
      {
        $project: {
          totalSeats: { $ifNull: ["$totalSeats", 0] },
          occupiedCount: {
            $size: { $ifNull: ["$occupiedSeats", []] },
          },
        },
      },
      {
        $group: {
          _id: null,
          totalSeats: { $sum: "$totalSeats" },
          totalOccupied: { $sum: "$occupiedCount" },
        },
      },
    ]);

    const seatInfo = classSeats[0] || {
      totalSeats: 0,
      totalOccupied: 0,
    };

    const availableSeats = Math.max(
      seatInfo.totalSeats - seatInfo.totalOccupied,
      0,
    );

    // ---------- CPU LOAD ----------
    const cpuLoad = await getCpuLoad();

    // ---------- RESPONSE ----------
    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalTeachers,
        totalStudents,
        totalAdmins,
        totalStaff,
        totalClasses,
        activeStudents,
        recentSignups,
        attendanceSummary,
        cpuLoad,
        seats: {
          totalSeats: seatInfo.totalSeats,
          occupied: seatInfo.totalOccupied,
          available: availableSeats,
        },
      },
    });
  } catch (error) {
    console.error("Admin dashboard stats error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard stats",
    });
  }
};

// ================= TEACHER DASHBOARD =================
export const teacher_getStats = async (req, res) => {
  try {
    const userId = req.user._id;
    // Get teacher profile
    const teacher = await Teacher.findOne({ user: userId });

    const classTeacher = teacher?._id;

    const findTeacherClass = await Classmodel.findOne({
      classTeacher,
    }).populate("classTeacher");

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    // Calculate total experience duration from joining date
    const currentYear = new Date().getFullYear();
    const joiningYear = new Date(teacher.joiningDate).getFullYear();
    const yearsSinceJoining = currentYear - joiningYear;

    // Prepare stats object
    const teacherStats = {
      employeeId: teacher.employeeId,
      subject: teacher.subject,
      qualification: teacher.qualification,
      experienceYears: teacher.experienceYears,
      yearsSinceJoining,
      assignedClass: teacher.assignedClass,
      findTeacherClass,
      salary: teacher.salary,
      expertise: teacher.expertise,
      joiningDate: teacher.joiningDate,
    };

    res.status(200).json({
      success: true,
      data: teacherStats,
});
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};
