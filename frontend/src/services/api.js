const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.message || 'API request failed')
    }
    
    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// Auth API
export const authAPI = {
  login: async (username, password) => {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    })
  }
}

// Student API
export const studentAPI = {
  getAll: async () => {
    return apiCall('/students')
  },
  
  getById: async (id) => {
    return apiCall(`/students/${id}`)
  },
  
  add: async (studentData) => {
    return apiCall('/students', {
      method: 'POST',
      body: JSON.stringify(studentData)
    })
  },
  
  update: async (id, studentData) => {
    return apiCall(`/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(studentData)
    })
  },
  
  delete: async (id) => {
    return apiCall(`/students/${id}`, {
      method: 'DELETE'
    })
  }
}

// Attendance API
export const attendanceAPI = {
  mark: async (rollNo, status) => {
    return apiCall('/attendance', {
      method: 'POST',
      body: JSON.stringify({ rollNo, status })
    })
  },
  
  getAll: async () => {
    return apiCall('/attendance')
  },
  
  getByStudent: async (studentId) => {
    return apiCall(`/attendance/student/${studentId}`)
  },
  
  getByDate: async (date) => {
    return apiCall(`/attendance/date/${date}`)
  }
}

