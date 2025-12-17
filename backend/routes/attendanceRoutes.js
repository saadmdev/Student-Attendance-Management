import express from 'express'
import { 
  markAttendance, 
  getAttendanceByStudent,
  getAttendanceByDate,
  getAllAttendance 
} from '../controllers/attendanceController.js'

const router = express.Router()

// GET /api/attendance - Get all attendance records
router.get('/', getAllAttendance)

// GET /api/attendance/student/:studentId - Get attendance for a student
router.get('/student/:studentId', getAttendanceByStudent)

// GET /api/attendance/date/:date - Get attendance for a specific date
router.get('/date/:date', getAttendanceByDate)

// POST /api/attendance - Mark attendance
router.post('/', markAttendance)

export default router

