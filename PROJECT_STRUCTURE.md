# AIHR Project Structure & Tree

## 📁 Complete Project Tree

```
AIHR/
│
├── 📄 README.md                          # Project documentation and setup instructions
├── 📄 API.md                             # Complete REST API documentation
├── 📄 package.json                       # Backend root package.json (dependencies & scripts)
├── 📄 jest.config.js                     # Jest test configuration
├── 📄 server.js                          # Express server entry point (main backend file)
├── 📄 Dockerfile                         # Backend Docker configuration
├── 📄 docker-compose.yml                 # Docker Compose setup (PostgreSQL + Backend)
├── 📄 start.bat                          # Windows startup script
├── 📄 start.sh                           # Linux/Mac startup script
│
├── 📂 backend/                           # Backend API Server
│   ├── 📂 config/
│   │   └── 📄 database.js                 # Database configuration (PostgreSQL/SQLite)
│   │                                     # - Handles DB connection & initialization
│   │                                     # - Auto-fallback from PostgreSQL to SQLite
│   │                                     # - Creates tables (users, jobs, candidates, matches)
│   │
│   ├── 📂 middleware/
│   │   └── 📄 auth.js                    # JWT authentication middleware
│   │                                     # - Verifies JWT tokens
│   │                                     # - Protects routes requiring authentication
│   │
│   ├── 📂 routes/
│   │   ├── 📄 auth.js                    # Authentication routes
│   │   │                                 # - POST /register (user registration)
│   │   │                                 # - POST /login (user login)
│   │   │                                 # - GET /me (get current user)
│   │   │
│   │   ├── 📄 jobs.js                    # Job management routes
│   │   │                                 # - GET /jobs (list all jobs)
│   │   │                                 # - GET /jobs/:id (get single job)
│   │   │                                 # - POST /jobs (create job)
│   │   │                                 # - PUT /jobs/:id (update job)
│   │   │                                 # - DELETE /jobs/:id (delete job)
│   │   │
│   │   ├── 📄 candidates.js              # Candidate management routes
│   │   │                                 # - GET /candidates (list all candidates)
│   │   │                                 # - GET /candidates/:id (get single candidate)
│   │   │                                 # - POST /candidates (create candidate)
│   │   │                                 # - POST /candidates/bulk-import (bulk import)
│   │   │                                 # - PUT /candidates/:id (update candidate)
│   │   │                                 # - DELETE /candidates/:id (delete candidate)
│   │   │
│   │   └── 📄 matches.js                 # Matching engine routes
│   │                                     # - POST /matches/job/:jobId/match (run matching)
│   │                                     # - GET /matches/job/:jobId (get matches for job)
│   │                                     # - GET /matches (get all matches)
│   │
│   └── 📂 tests/                         # Backend API tests
│       ├── 📄 auth.test.js               # Authentication API tests (Jest + Supertest)
│       └── 📄 jobs.test.js                # Job management API tests
│
├── 📂 frontend/                          # React Frontend Application
│   ├── 📄 package.json                   # Frontend dependencies (React, Three.js, etc.)
│   ├── 📄 vite.config.js                 # Vite build configuration
│   ├── 📄 tailwind.config.js             # Tailwind CSS configuration
│   ├── 📄 postcss.config.js              # PostCSS configuration
│   ├── 📄 index.html                     # HTML entry point
│   ├── 📄 Dockerfile                     # Frontend Docker configuration
│   ├── 📄 nginx.conf                     # Nginx config for production deployment
│   │
│   └── 📂 src/                           # Source code
│       ├── 📄 main.jsx                   # React entry point (mounts App)
│       ├── 📄 App.jsx                    # Main App component (routing setup)
│       ├── 📄 index.css                  # Global styles (Tailwind imports)
│       │
│       ├── 📂 components/                # Reusable React components
│       │   ├── 📄 Layout.jsx             # Main layout wrapper (navbar, footer)
│       │   ├── 📄 JobForm.jsx            # Form component for creating/editing jobs
│       │   ├── 📄 CandidateForm.jsx      # Form component for creating/editing candidates
│       │   ├── 📄 BulkImportModal.jsx    # Modal for bulk importing candidates (CSV)
│       │   ├── 📄 ThreeScene.jsx         # Three.js scene wrapper component
│       │   └── 📄 FloatingShapes.jsx     # 3D animated shapes component (landing page)
│       │
│       ├── 📂 pages/                     # Page components (routes)
│       │   ├── 📄 LandingPage.jsx        # Landing page with 3D animations
│       │   ├── 📄 Login.jsx              # User login page
│       │   ├── 📄 Register.jsx           # User registration page
│       │   ├── 📄 Dashboard.jsx          # Main dashboard (stats & recent activity)
│       │   ├── 📄 Jobs.jsx               # Job listing & management page
│       │   ├── 📄 Candidates.jsx         # Candidate listing & management page
│       │   └── 📄 Matches.jsx            # Job-candidate matches view page
│       │
│       ├── 📂 contexts/                  # React Context providers
│       │   └── 📄 AuthContext.jsx        # Authentication context (user state, login/logout)
│       │
│       └── 📂 services/                  # API service layer
│           └── 📄 api.js                 # Axios HTTP client (API calls to backend)
│
└── 📂 data/                              # SQLite database file (if using SQLite)
    └── 📄 aihr.db                        # SQLite database (created automatically)

```

## 🗂️ Detailed Folder Structure

### Root Level Files

| File | Purpose | Details |
|------|---------|---------|
| `README.md` | Project documentation | Setup instructions, features, tech stack, API overview |
| `API.md` | API documentation | Complete REST API endpoint documentation with examples |
| `package.json` | Backend dependencies | Express, PostgreSQL/SQLite, JWT, bcrypt, testing tools |
| `server.js` | Main server entry | Express app setup, middleware, route mounting, DB initialization |
| `jest.config.js` | Test configuration | Jest test environment and file patterns |
| `Dockerfile` | Backend container | Node.js backend Docker image |
| `docker-compose.yml` | Container orchestration | PostgreSQL + Backend services setup |
| `start.bat` | Windows startup | Batch script to start development server |
| `start.sh` | Unix startup | Shell script to start development server |

### Backend (`/backend`)

#### `/backend/config`
- **`database.js`** (268 lines)
  - Database connection management
  - PostgreSQL primary, SQLite fallback
  - Table creation and migrations
  - Database query abstraction layer

#### `/backend/middleware`
- **`auth.js`**
  - JWT token verification
  - Authentication middleware for protected routes
  - User extraction from token

#### `/backend/routes`
- **`auth.js`**: User registration, login, current user info
- **`jobs.js`**: Full CRUD operations for job postings
- **`candidates.js`**: CRUD operations + bulk import for candidates
- **`matches.js`**: Matching algorithm execution and match retrieval

#### `/backend/tests`
- **`auth.test.js`**: Authentication endpoint tests
- **`jobs.test.js`**: Job management endpoint tests
- Uses Jest + Supertest for API testing

### Frontend (`/frontend`)

#### Root Configuration Files
- **`package.json`**: React 18, Three.js, Tailwind CSS, Vite
- **`vite.config.js`**: Vite bundler configuration, proxy setup
- **`tailwind.config.js`**: Tailwind CSS customization
- **`postcss.config.js`**: PostCSS processor config
- **`index.html`**: HTML entry point
- **`Dockerfile`**: Production frontend build container
- **`nginx.conf`**: Nginx reverse proxy configuration

#### `/frontend/src/components`
- **`Layout.jsx`**: Main app layout with navigation
- **`JobForm.jsx`**: Job creation/editing form component
- **`CandidateForm.jsx`**: Candidate creation/editing form component
- **`BulkImportModal.jsx`**: CSV bulk import modal
- **`ThreeScene.jsx`**: Three.js scene wrapper
- **`FloatingShapes.jsx`**: 3D animated shapes for landing page

#### `/frontend/src/pages`
- **`LandingPage.jsx`**: Public landing page with 3D animations
- **`Login.jsx`**: User authentication page
- **`Register.jsx`**: User registration page
- **`Dashboard.jsx`**: Main dashboard with statistics
- **`Jobs.jsx`**: Job listing and management interface
- **`Candidates.jsx`**: Candidate listing and management interface
- **`Matches.jsx`**: Job-candidate matching results view

#### `/frontend/src/contexts`
- **`AuthContext.jsx`**: Global authentication state management

#### `/frontend/src/services`
- **`api.js`**: Centralized Axios client for all API calls

## 🔧 Technology Stack Summary

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.18
- **Database**: PostgreSQL 15 (primary) / SQLite (fallback)
- **Authentication**: JWT (jsonwebtoken) + bcryptjs
- **Validation**: express-validator
- **Testing**: Jest + Supertest
- **Other**: dotenv, cors, multer

### Frontend
- **Framework**: React 18.2
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3.3
- **3D Graphics**: Three.js 0.158 + @react-three/fiber + @react-three/drei
- **Routing**: React Router DOM 6.20
- **HTTP Client**: Axios 1.6
- **CSS Processing**: PostCSS + Autoprefixer

### DevOps
- **Containerization**: Docker + Docker Compose
- **Web Server**: Nginx (production frontend)
- **Database**: PostgreSQL 15 Alpine (Docker)

## 📊 Database Schema

The database includes these tables (managed in `backend/config/database.js`):

1. **`users`**: User accounts (id, email, name, password_hash, role, timestamps)
2. **`jobs`**: Job postings (id, recruiter_id, title, description, requirements, location, timestamps)
3. **`candidates`**: Candidate profiles (id, name, email, skills, experience, resume_text, timestamps)
4. **`matches`**: Job-candidate matches (id, job_id, candidate_id, relevance_score, matched_keywords, timestamps)

## 🌐 API Endpoints Summary

- **Authentication**: `/api/auth/*` (register, login, me)
- **Jobs**: `/api/jobs/*` (CRUD operations)
- **Candidates**: `/api/candidates/*` (CRUD + bulk import)
- **Matches**: `/api/matches/*` (matching engine, retrieval)

All endpoints except `/api/auth/register` and `/api/auth/login` require JWT authentication.

## 📦 Key Features

1. **Smart Matching Engine**: Keyword-based algorithm (ready for LLM upgrade)
2. **Bulk Import**: CSV candidate import functionality
3. **3D Visualizations**: Three.js animated landing page
4. **Secure Authentication**: JWT-based with password hashing
5. **Database Flexibility**: PostgreSQL or SQLite support
6. **Docker Support**: Full containerization setup
7. **Testing**: Jest test suite for API endpoints
8. **Responsive Design**: Mobile-friendly Tailwind CSS UI

## 🚀 Development Workflow

1. **Backend**: Run `npm run dev` (uses nodemon)
2. **Frontend**: Run `cd frontend && npm run dev` (uses Vite)
3. **Database**: Auto-initializes on backend start (PostgreSQL preferred, SQLite fallback)
4. **Testing**: Run `npm test` for backend tests

## 📝 Notes

- The matching algorithm is located in `backend/routes/matches.js` and is designed for easy LLM/semantic upgrade
- Database configuration auto-detects PostgreSQL availability and falls back to SQLite
- Frontend and backend can run separately during development
- Docker Compose sets up PostgreSQL + Backend together
- Frontend uses Vite dev server with proxy to backend API

