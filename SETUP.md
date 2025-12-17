# CareerConnect Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- Git

## Installation Steps

### 1. Clone/Download Project
```bash
# If using Git
git clone <repository-url>
cd careerconnect

# Or download and extract ZIP file
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Environment Configuration
- Backend `.env` file is already configured for local MongoDB
- Update `JWT_SECRET` in `.env` for production

### 5. Database Setup
```bash
# From backend directory
node sampleData.js
```

This creates sample users:
- **Recruiter**: recruiter@test.com / password123
- **Job Seeker**: jobseeker@test.com / password123

## Running the Application

### Method 1: Using Batch Scripts (Windows)
```bash
# Terminal 1: Start Backend
start-backend.bat

# Terminal 2: Start Frontend
start-frontend.bat
```

### Method 2: Manual Start
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm start
```

## Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000 (basic endpoint)

## Testing the Application

### 1. Register New Users
- Go to http://localhost:3000/register
- Create both recruiter and job seeker accounts

### 2. Test Job Seeker Flow
- Login as job seeker
- Browse jobs at /jobs
- Apply for jobs with resume upload
- Check applications in dashboard

### 3. Test Recruiter Flow
- Login as recruiter
- Post new jobs at /post-job
- View posted jobs in dashboard
- Check job applications
- Update application status

## Troubleshooting

### Common Issues
1. **MongoDB Connection Error**
   - Ensure MongoDB is running on localhost:27017
   - Check MongoDB service status

2. **Port Already in Use**
   - Backend: Change PORT in .env file
   - Frontend: React will prompt for different port

3. **File Upload Issues**
   - Check uploads/ directory exists in backend
   - Verify file permissions

4. **CORS Errors**
   - Ensure backend is running on port 5000
   - Check proxy setting in frontend package.json

### Reset Database
```bash
cd backend
node sampleData.js
```

## Project Structure
```
CareerConnect/
├── backend/          # Node.js API
├── frontend/         # React App
├── start-backend.bat # Backend start script
├── start-frontend.bat# Frontend start script
└── README.md         # Project documentation
```