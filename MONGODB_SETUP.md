# MongoDB Integration Setup

The Career Map application has been successfully integrated with MongoDB. This document explains how to set up and use the database features.

## 🗄️ Database Architecture

### Collections
- **users** - User profiles, skills, progress, and preferences
- **careerPaths** - Career guidance with learning paths and roles
- **skills** - Technical and soft skills with learning resources
- **courses** - Educational courses with ratings and curriculum
- **jobs** - Job opportunities with requirements and benefits

### Key Features
- ✅ User authentication with JWT tokens
- ✅ User profile management
- ✅ Skill tracking and recommendations
- ✅ Career path exploration
- ✅ Course recommendations
- ✅ Real-time chat with Socket.IO
- ✅ Comprehensive API endpoints

## 🚀 Quick Start

### 1. Database Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB locally
# On macOS with Homebrew:
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# The default connection string:
MONGODB_URI=mongodb://localhost:27017/career-map
```

**Option B: MongoDB Atlas (Cloud)**
```bash
# Create a free cluster at https://cloud.mongodb.com
# Get your connection string and update .env:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/career-map
```

### 2. Environment Configuration
```bash
# Copy the example environment file
cp .env.example .env

# Update the MongoDB URI and JWT secret
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your-super-secret-jwt-key
```

### 3. Seed Database
```bash
# Populate with sample data
npm run seed
```

### 4. Start Development Server
```bash
npm run dev
```

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/progress` - Update progress
- `POST /api/users/skills` - Add skill
- `DELETE /api/users/skills/:skill` - Remove skill
- `POST /api/users/courses/:courseId/complete` - Mark course complete
- `GET /api/users` - Search users

### Career Paths
- `GET /api/career-paths` - Get all career paths
- `GET /api/career-paths/:id` - Get specific career path
- `GET /api/career-paths/recommendations/for-me` - Get recommendations
- `GET /api/career-paths/meta/categories` - Get categories
- `POST /api/career-paths/:id/explore` - Mark as explored

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills/:id` - Get specific skill
- `GET /api/skills/recommendations/for-me` - Get recommendations
- `GET /api/skills/meta/categories` - Get skill categories
- `GET /api/skills/meta/trending` - Get trending skills
- `GET /api/skills/meta/by-demand` - Get skills by demand level

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get specific course
- `GET /api/courses/recommendations/for-me` - Get recommendations
- `GET /api/courses/meta/featured` - Get featured courses
- `GET /api/courses/meta/categories` - Get categories
- `POST /api/courses/:id/enroll` - Enroll in course

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get specific job
- `GET /api/jobs/recommendations/for-me` - Get recommendations
- `GET /api/jobs/meta/industries` - Get industries
- `GET /api/jobs/meta/locations` - Get locations
- `POST /api/jobs/:id/apply` - Apply to job
- `GET /api/jobs/meta/featured` - Get featured jobs

## 🎯 Frontend Integration

### Authentication Usage
```tsx
import { useAuth } from './contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <LoginDialog>Sign In</LoginDialog>;
  }
  
  return <div>Welcome {user.firstName}!</div>;
}
```

### API Calls with Authentication
```tsx
const fetchUserData = async () => {
  const response = await fetch('/api/users/profile', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.json();
};
```

## 🔧 Development Features

### Sample Data
The seeding script creates:
- 3 skills (JavaScript, React, Python)
- 2 career paths (Frontend Developer, Data Scientist)
- 2 courses (React Course, Python Bootcamp)
- 2 jobs (Frontend Developer, Data Scientist)

### Real-time Features
- WebSocket chat between users and mentors
- Live updates for job postings
- Real-time notifications

### Security Features
- JWT-based authentication
- Password hashing with bcrypt
- Request validation with Zod
- Protected routes with middleware

## 🚀 Production Deployment

### Environment Variables
```bash
MONGODB_URI=mongodb+srv://...
JWT_SECRET=production-secret-key
NODE_ENV=production
```

### Build Commands
```bash
npm run build  # Build both client and server
npm start      # Start production server
```

## 💡 Usage Examples

### User Registration Flow
1. User clicks "Get Started" button
2. Fills registration form (email, password, name)
3. Backend validates data and creates user
4. JWT token issued and stored
5. User redirected to dashboard

### Career Path Recommendation
1. User completes profile with skills and interests
2. Algorithm matches user skills with career path requirements
3. Scores calculated based on skill overlap and interests
4. Top recommendations returned with explanations

### Course Recommendation
1. User's current skills and career goals analyzed
2. Courses filtered by relevance, difficulty, and preferences
3. Recommendations include matching skills and reasons
4. User can enroll and track progress

## 🔄 Data Flow

```
Frontend (React) 
    ↓ HTTP/WebSocket
Backend (Express + Socket.IO)
    ↓ Mongoose ODM
MongoDB Database
```

## 📊 Collections Schema

### User Document Example
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "skills": ["JavaScript", "React"],
  "careerInterests": ["Web Development"],
  "progress": {
    "coursesCompleted": ["course_id_1"],
    "skillsCompleted": ["JavaScript"],
    "careerPathsExplored": ["frontend_dev"]
  },
  "preferences": {
    "workType": "remote",
    "preferredIndustries": ["Technology"]
  }
}
```

## 🎉 Success!

Your Career Map application now has a fully functional MongoDB backend with:
- Complete user management system
- Intelligent recommendation algorithms
- Real-time communication features
- Comprehensive API endpoints
- Production-ready architecture

The system is ready for both development and production use with proper environment configuration.
