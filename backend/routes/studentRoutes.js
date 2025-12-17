import express from 'express'
import { 
  addStudent, 
  getAllStudents, 
  getStudentById,
  updateStudent,
  deleteStudent 
} from '../controllers/studentController.js'

const router = express.Router()

// GET /api/students - Get all students
router.get('/', getAllStudents)

// GET /api/students/:id - Get student by ID
router.get('/:id', getStudentById)

// POST /api/students - Add new student
router.post('/', addStudent)

// PUT /api/students/:id - Update student
router.put('/:id', updateStudent)

// DELETE /api/students/:id - Delete student
router.delete('/:id', deleteStudent)

export default router

