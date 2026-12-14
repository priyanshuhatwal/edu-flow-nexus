import Attendance from "../models/Attendance.js";
import AttendanceLock from "../models/attendanceLock.js";
import ClassModel from "../models/Class.js";
import Subject from "../models/Subject.js";

/* =====================================================
   RECORD BATCH ATTENDANCE (NO AUTO LOCK)
===================================================== */
export const recordBatchAttendance = async (req, res) => {
  try {
    const { records } = req.body;

    if (!records || !Array.isArray(records) || records.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid or missing attendance records",
      });
    }

    const { classId, date, session } = records[0];

    /* ❌ BLOCK IF ALREADY LOCKED */
    const lockDate = new Date(date);
    lockDate.setHours(0, 0, 0, 0);

    const locked = await AttendanceLock.findOne({
      classId,
      date: lockDate,
      session,
      isLocked: true,
    });

    if (locked) {
      return res.status(400).json({
        success: false,
        message: "Attendance is locked for this date/session",
      });
    }

    /* VALIDATE RECORDS */
    for (const r of records) {
      if (!r.classId || !r.studentId || !r.attendanceStatus) {
        return res.status(400).json({
          success: false,
          message: "Invalid attendance record",
        });
      }
    }

    const newRecords = await Attendance.insertMany(records);

    /* 🔓 CREATE LOCK ENTRY (UNLOCKED BY DEFAULT) */
    const existingLock = await AttendanceLock.findOne({
      classId,
      date: lockDate,
      session,
    });

    if (!existingLock) {
      await AttendanceLock.create({
        classId,
        date: lockDate,
        session,
        isLocked: false,
        lockedBy: null,
      });
    }

    return res.status(201).json({
      success: true,
      message: "Attendance saved successfully",
      count: newRecords.length,
    });
  } catch (error) {
    console.error("Record Attendance Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/* =====================================================
   VIEW ATTENDANCE (CORRECT LOCK STATUS)
===================================================== */
export const viewAttendance = async (req, res) => {
  try {
    const { date, classId, session } = req.query;

    if (!classId || !date || !session) {
      return res.status(400).json({
        success: false,
        message: "classId, date and session are required",
      });
    }

    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const records = await Attendance.find({
      classId,
      date: { $gte: startDate, $lte: endDate },
      session,
    })
      .populate({
        path: "studentId",
        select: "user rollNumber",
        populate: { path: "user", select: "name email" },
      })
      .populate({
        path: "classId",
        select: "name section",
      });

    if (records.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No attendance records found",
      });
    }

    /* 🔒 CHECK LOCK */
    const lock = await AttendanceLock.findOne({
      classId,
      date: startDate,
      session,
      isLocked: true,
    });

    const locked = !!lock;

    /* SUMMARY */
    const summary = records.reduce(
      (acc, r) => {
        acc.total++;
        acc[r.attendanceStatus || "present"]++;
        return acc;
      },
      { total: 0, present: 0, absent: 0, late: 0 }
    );

    res.status(200).json({
      success: true,
      locked,
      date,
      session,
      classId,
      summary,
      records: records.map((r) => ({
        _id: r._id,
        studentId: r.studentId?._id,
        studentName: r.studentId?.user?.name || "N/A",
        rollNumber: r.studentId?.rollNumber || "N/A",
        classId: r.classId?._id,
        className: r.classId
          ? `${r.classId.name} ${r.classId.section || ""}`
          : "N/A",
        attendanceStatus: r.attendanceStatus || "present",
        date: r.date,
        session: r.session,
      })),
    });
  } catch (error) {
    console.error("View Attendance Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =====================================================
   TOGGLE ATTENDANCE LOCK (ADMIN ONLY)
===================================================== */
export const toggleAttendanceLock = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can lock/unlock attendance",
      });
    }

    const { classId, date, session } = req.body;

    if (!classId || !date || !session) {
      return res.status(400).json({
        success: false,
        message: "classId, date and session are required",
      });
    }

    const lockDate = new Date(date);
    lockDate.setHours(0, 0, 0, 0);

    let lock = await AttendanceLock.findOne({
      classId,
      date: lockDate,
      session,
    });

    if (!lock) {
      lock = await AttendanceLock.create({
        classId,
        date: lockDate,
        session,
        isLocked: true,
        lockedBy: req.user._id,
      });

      return res.status(200).json({
        success: true,
        locked: true,
        message: "Attendance locked 🔒",
      });
    }

    lock.isLocked = !lock.isLocked;
    lock.lockedBy = lock.isLocked ? req.user._id : null;
    await lock.save();

    return res.status(200).json({
      success: true,
      locked: lock.isLocked,
      message: lock.isLocked
        ? "Attendance locked 🔒"
        : "Attendance unlocked 🔓",
    });
  } catch (error) {
    console.error("Toggle Lock Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to toggle attendance lock",
    });
  }
};

/* =====================================================
   EDIT ATTENDANCE (BLOCK WHEN LOCKED)
===================================================== */
export const editAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance not found",
      });
    }

    const lockDate = new Date(attendance.date);
    lockDate.setHours(0, 0, 0, 0);

    const lock = await AttendanceLock.findOne({
      classId: attendance.classId,
      date: lockDate,
      session: attendance.session,
      isLocked: true,
    });

    if (lock) {
      return res.status(403).json({
        success: false,
        message: "Attendance is locked 🔒",
      });
    }

    attendance.attendanceStatus = req.body.attendanceStatus;
    await attendance.save();

    res.status(200).json({
      success: true,
      message: "Attendance updated successfully",
    });
  } catch (error) {
    console.error("Edit Attendance Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const markAttendance = async (req, res) => {
  try {

    console.log("Attendance Body:", req.body);

    const { classId, date, attendance } = req.body;

    if (!classId || !date || !attendance) {
      return res.status(400).json({
        success: false,
        message: "classId, date and attendance are required"
      });
    }

    const records = [];

    for (const studentId in attendance) {

      records.push({
        classId,
        date,
        studentId,
        attendanceStatus: attendance[studentId] ? "present" : "absent"
      });

    }

    await teacherAttendaceSchema.insertMany(records);

    return res.status(201).json({
      success: true,
      message: "Attendance saved successfully"
    });

  } catch (error) {

    console.error("Attendance Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });

  }
};