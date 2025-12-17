# CareerConnect - Job Portal & Recruitment Platform

A complete MERN Stack job portal application for internship project submission.

## Tech Stack
- **Frontend**: React.js, React Router, Axios, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## Features
- User Registration & Login (Job Seeker/Recruiter)
- JWT Authentication
- Job CRUD operations
- Job Search & Filter
- Job Applications
- File Upload (Resume)
- Role-based Dashboards

## Project Structure
```
CareerConnect/
├── backend/                 # Node.js/Express API
│   ├── config/             # Database & environment config
│   ├── controllers/        # Business logic (MVC)
│   ├── middleware/         # Authentication & validation
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── uploads/           # File storage
│   ├── .env               # Environment variables
│   ├── server.js          # Entry point
│   └── package.json       # Dependencies
├── frontend/              # React.js application
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Route components
│   │   ├── context/       # State management
│   │   ├── utils/         # Helper functions
│   │   ├── App.js         # Main component
│   │   └── index.js       # Entry point
│   ├── package.json       # Dependencies
│   └── tailwind.config.js # Styling config
└── README.md              # Project documentation
```

## Installation & Setup
1. Clone the repository
2. Setup backend (see backend/README.md)
3. Setup frontend (see frontend/README.md)
4. Configure MongoDB Atlas
5. Run both servers

## API Endpoints
- **Auth**: `/api/auth/register`, `/api/auth/login`
- **Jobs**: `/api/jobs` (GET, POST, PUT, DELETE)
- **Applications**: `/api/applications`
- **Users**: `/api/users/profile`

## Database Schema
- **Users**: Authentication & profile data
- **Jobs**: Job postings with company details
- **Applications**: Job applications with resume links

---
**Internship Project by**: [Your Name]
**Submission Date**: [Date]