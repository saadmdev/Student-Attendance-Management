import Student from '../models/Student.js'

// GET /api/students - Get all students
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 })
    
    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    })
  } catch (error) {
    console.error('Get students error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching students',
      error: error.message
    })
  }
}

// GET /api/students/:id - Get student by ID
export const getStudentById = async (req, res) => {
  try {
    const { id } = req.params
    const student = await Student.findById(id)

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      })
    }

    res.status(200).json({
      success: true,
      data: student
    })
  } catch (error) {
    console.error('Get student error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching student',
      error: error.message
    })
  }
}

// POST /api/students - Add new student
export const addStudent = async (req, res) => {
  try {
    const { name, number, city, rollNo } = req.body

    // Validate input
    if (!name || !number || !city || !rollNo) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required: name, number, city, rollNo'
      })
    }

    // Check for duplicate roll number
    const existingStudent = await Student.findOne({ rollNo })
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'Roll number already exists'
      })
    }

    // Create new student
    const student = await Student.create({
      name,
      number,
      city,
      rollNo
    })

    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: student
    })
  } catch (error) {
    console.error('Add student error:', error)
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Roll number already exists'
      })
    }

    res.status(500).json({
      success: false,
      message: 'Error adding student',
      error: error.message
    })
  }
}

// PUT /api/students/:id - Update student
export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params
    const { name, number, city, rollNo } = req.body

    const student = await Student.findByIdAndUpdate(
      id,
      { name, number, city, rollNo },
      { new: true, runValidators: true }
    )

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: student
    })
  } catch (error) {
    console.error('Update student error:', error)
    res.status(500).json({
      success: false,
      message: 'Error updating student',
      error: error.message
    })
  }
}

// DELETE /api/students/:id - Delete student
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params
    const student = await Student.findByIdAndDelete(id)

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: student
    })
  } catch (error) {
    console.error('Delete student error:', error)
    res.status(500).json({
      success: false,
      message: 'Error deleting student',
      error: error.message
    })
  }
}

