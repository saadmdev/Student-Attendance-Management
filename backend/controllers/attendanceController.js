import Attendance from '../models/Attendance.js'
import Student from '../models/Student.js'

// POST /api/attendance - Mark attendance
export const markAttendance = async (req, res) => {
  try {
    const { rollNo, status } = req.body

    // Validate input
    if (!rollNo || !status) {
      return res.status(400).json({
        success: false,
        message: 'rollNo and status are required'
      })
    }

    if (!['present', 'absent'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either "present" or "absent"'
      })
    }

    // Find student by roll number
    const student = await Student.findOne({ rollNo })
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      })
    }

    // Check if attendance already marked for today
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const existingAttendance = await Attendance.findOne({
      student: student._id,
      date: {
        $gte: today,
        $lt: tomorrow
      }
    })

    if (existingAttendance) {
      // Update existing attendance
      existingAttendance.status = status
      await existingAttendance.save()

      return res.status(200).json({
        success: true,
        message: 'Attendance updated successfully',
        data: existingAttendance
      })
    }

    // Create new attendance record
    const attendance = await Attendance.create({
      student: student._id,
      rollNo,
      status,
      date: new Date()
    })

    res.status(201).json({
      success: true,
      message: 'Attendance marked successfully',
      data: attendance
    })
  } catch (error) {
    console.error('Mark attendance error:', error)
    res.status(500).json({
      success: false,
      message: 'Error marking attendance',
      error: error.message
    })
  }
}

// GET /api/attendance - Get all attendance records
export const getAllAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find()
      .populate('student', 'name rollNo')
      .sort({ date: -1, createdAt: -1 })

    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance
    })
  } catch (error) {
    console.error('Get attendance error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching attendance',
      error: error.message
    })
  }
}

// GET /api/attendance/student/:studentId - Get attendance for a student
export const getAttendanceByStudent = async (req, res) => {
  try {
    const { studentId } = req.params
    const attendance = await Attendance.find({ student: studentId })
      .populate('student', 'name rollNo')
      .sort({ date: -1 })

    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance
    })
  } catch (error) {
    console.error('Get attendance by student error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching attendance',
      error: error.message
    })
  }
}

// GET /api/attendance/date/:date - Get attendance for a specific date
export const getAttendanceByDate = async (req, res) => {
  try {
    const { date } = req.params
    const targetDate = new Date(date)
    targetDate.setHours(0, 0, 0, 0)
    const nextDate = new Date(targetDate)
    nextDate.setDate(nextDate.getDate() + 1)

    const attendance = await Attendance.find({
      date: {
        $gte: targetDate,
        $lt: nextDate
      }
    })
      .populate('student', 'name rollNo number city')
      .sort({ createdAt: 1 })

    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance
    })
  } catch (error) {
    console.error('Get attendance by date error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching attendance',
      error: error.message
    })
  }
}

