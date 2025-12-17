# Student Attendance Management System - Re-Engineering Project

## Project Overview

This project demonstrates a complete software re-engineering process, transforming a legacy vanilla JavaScript application into a modern, scalable web application using React, Node.js, Express, and MongoDB.

## Project Structure

```
Attendance Management System/
├── legacy/                    # Original legacy system
│   ├── index.html
│   ├── index.js
│   ├── student.html
│   ├── student.js
│   ├── style.css
│   └── AS_IS_ANALYSIS.md     # Detailed legacy system analysis
├── frontend/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API service layer
│   │   └── App.jsx
│   └── package.json
├── backend/                   # Node.js + Express backend
│   ├── models/               # Mongoose schemas
│   ├── routes/               # API routes
│   ├── controllers/          # Business logic
│   └── server.js
└── README.md
```

## Technology Stack

### Legacy System (AS-IS)
- **Frontend**: HTML, Vanilla JavaScript, Bootstrap 5
- **Storage**: Browser localStorage
- **Backend**: None
- **Database**: None

### Modern System (TO-BE)
- **Frontend**: React 18, Vite, Tailwind CSS, React Router
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Architecture**: Layered architecture (Models, Routes, Controllers)

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

#### 1. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance_db
JWT_SECRET=your-secret-key
NODE_ENV=development
```

Start MongoDB (if running locally):
```bash
# Make sure MongoDB is running on your system
```

Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:5000`

#### 2. Frontend Setup
```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory (optional):
```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Teacher login

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Add new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Attendance
- `GET /api/attendance` - Get all attendance records
- `GET /api/attendance/student/:studentId` - Get attendance for a student
- `GET /api/attendance/date/:date` - Get attendance for a date
- `POST /api/attendance` - Mark attendance

## Features

### Legacy System Features
- ✅ Teacher login (hard-coded credentials)
- ✅ Add students
- ✅ View student list
- ✅ Mark attendance (Present/Absent)
- ❌ Attendance not persisted
- ❌ No data validation
- ❌ No backend

### Modern System Features
- ✅ Secure authentication (API-based)
- ✅ Add students with validation
- ✅ View student list
- ✅ Mark attendance (persisted in database)
- ✅ Data persistence across sessions
- ✅ RESTful API architecture
- ✅ Database storage (MongoDB)
- ✅ Error handling
- ✅ Responsive UI with Tailwind CSS

## Re-Engineering Process

### Step 1: Reverse Engineering (AS-IS)
- Analyzed legacy system behavior
- Documented functional flows
- Identified code smells and limitations
- See `legacy/AS_IS_ANALYSIS.md` for details

### Step 2: Frontend Re-Engineering
- Created React application with Vite
- Implemented component-based architecture
- Used Tailwind CSS for styling
- No backend connection (state-based only)

### Step 3: Backend Development
- Created Express.js server
- Implemented layered architecture:
  - **Models**: Mongoose schemas (User, Student, Attendance)
  - **Routes**: API endpoint definitions
  - **Controllers**: Business logic
- RESTful API design

### Step 4: Database Re-Engineering
- Replaced localStorage with MongoDB
- Designed database schema:
  - Users collection
  - Students collection
  - Attendance collection
- Used Mongoose for schema validation

### Step 5: Frontend-Backend Integration
- Created API service layer
- Connected React components to backend APIs
- Implemented data fetching and submission
- Added error handling

### Step 6: Architecture Modernization
- Separation of concerns (frontend/backend)
- Client-server architecture
- RESTful communication
- Scalable structure

### Step 7: Documentation
- Before/after comparison
- Migration documentation
- API documentation

## Key Improvements

### Architecture
- **Legacy**: Monolithic, client-side only
- **Modern**: Client-server, layered architecture

### Data Storage
- **Legacy**: Browser localStorage (5-10MB limit, browser-specific)
- **Modern**: MongoDB (scalable, persistent, multi-user)

### Security
- **Legacy**: Hard-coded credentials, no validation
- **Modern**: API-based authentication, input validation

### Maintainability
- **Legacy**: Single files, no organization
- **Modern**: Component-based, modular structure

### Scalability
- **Legacy**: Limited by localStorage, single user
- **Modern**: Database-backed, supports multiple users

## Default Credentials

For demo purposes:
- **Username**: `durgesh`
- **Password**: `durgesh`

⚠️ **Note**: In production, implement proper password hashing and JWT tokens.

## Development Notes

- The system maintains backward compatibility with legacy credentials
- Attendance is tracked by date (one record per student per day)
- Student roll numbers must be unique
- All API responses follow a consistent format: `{ success: boolean, message: string, data: any }`

## Future Enhancements

- JWT-based authentication
- Password hashing with bcrypt
- Attendance reports and analytics
- Date range filtering
- Export functionality (CSV/PDF)
- User management system
- Role-based access control

## License

This project is for educational purposes as part of a Software Re-Engineering course.

