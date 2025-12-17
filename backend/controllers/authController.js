import User from '../models/User.js'

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { username, password } = req.body

    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      })
    }

    // Find user (for demo, using simple validation)
    // In production, use bcrypt for password hashing
    const user = await User.findOne({ username })

    if (!user) {
      // For backward compatibility with legacy system
      // If user doesn't exist and credentials match legacy, create user
      if (username === 'durgesh' && password === 'durgesh') {
        // Create default teacher user
        const newUser = await User.create({
          username: 'durgesh',
          password: 'durgesh', // In production, hash this
          role: 'teacher'
        })
        
        return res.status(200).json({
          success: true,
          message: 'Login successful',
          user: {
            id: newUser._id,
            username: newUser.username,
            role: newUser.role
          }
        })
      }
      
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      })
    }

    // Simple password check (for demo - use bcrypt in production)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        username: user.username,
        role: user.role
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message
    })
  }
}

