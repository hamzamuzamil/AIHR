# AI-Driven Recruitment Assistant (AIHR)

A professional, full-stack web application that automatically matches thousands of candidates to job descriptions using semantic relevance. Built with React, Node.js, PostgreSQL/SQLite, and Three.js.

## 🚀 Features

- **Smart Matching Engine**: Keyword-based matching algorithm (ready for LLM upgrade) that calculates relevance scores
- **Job Management**: Create, edit, and delete job postings with detailed requirements
- **Candidate Management**: Add individual candidates or bulk import via CSV
- **Interactive Dashboard**: View statistics and recent activity
- **Beautiful Landing Page**: Animated 3D shapes using Three.js
- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠 Tech Stack

### Frontend
- **React.js** 18.2.0 - UI framework
- **Three.js** / **@react-three/fiber** - 3D animations on landing page
- **Tailwind CSS** - Styling (clean, modern, no gradients)
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** (preferred) / **SQLite** (fallback) - Database
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Testing
- **Jest** - Test framework
- **Supertest** - API testing

## 📋 Prerequisites

- Node.js 18+ and npm
- PostgreSQL 15+ (optional - SQLite will be used if PostgreSQL is not available)
- Docker and Docker Compose (optional, for containerized deployment)

## 🚀 Quick Start

### Option 1: Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AIHR
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set:
   - `JWT_SECRET` - A secure random string for JWT signing
   - (Optional) PostgreSQL connection details, or leave empty to use SQLite

5. **Start the backend server**
   ```bash
   npm run dev
   ```
   
   The backend will run on `http://localhost:5000`

6. **Start the frontend development server** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```
   
   The frontend will run on `http://localhost:3000`

### Option 2: Docker Deployment

1. **Build and start containers**
   ```bash
   docker-compose up -d
   ```

2. **View logs**
   ```bash
   docker-compose logs -f backend
   ```

3. **Stop containers**
   ```bash
   docker-compose down
   ```

The application will be available at:
- Frontend: `http://localhost:3000` (if running separately)
- Backend API: `http://localhost:5000`

**Note**: With Docker, the backend uses PostgreSQL. The frontend still needs to be run separately for development.

## 📚 API Documentation

### Authentication

#### Register
```
POST /api/auth/register
Body: { name, email, password }
Response: { token, user }
```

#### Login
```
POST /api/auth/login
Body: { email, password }
Response: { token, user }
```

#### Get Current User
```
GET /api/auth/me
Headers: Authorization: Bearer <token>
Response: { user }
```

### Jobs

All job endpoints require authentication.

#### Get All Jobs
```
GET /api/jobs
Headers: Authorization: Bearer <token>
Response: { jobs: [...] }
```

#### Get Single Job
```
GET /api/jobs/:id
Headers: Authorization: Bearer <token>
Response: { job }
```

#### Create Job
```
POST /api/jobs
Headers: Authorization: Bearer <token>
Body: { title, description, requirements, location? }
Response: { message, job }
```

#### Update Job
```
PUT /api/jobs/:id
Headers: Authorization: Bearer <token>
Body: { title?, description?, requirements?, location? }
Response: { message, job }
```

#### Delete Job
```
DELETE /api/jobs/:id
Headers: Authorization: Bearer <token>
Response: { message }
```

### Candidates

All candidate endpoints require authentication.

#### Get All Candidates
```
GET /api/candidates
Headers: Authorization: Bearer <token>
Response: { candidates: [...] }
```

#### Get Single Candidate
```
GET /api/candidates/:id
Headers: Authorization: Bearer <token>
Response: { candidate }
```

#### Create Candidate
```
POST /api/candidates
Headers: Authorization: Bearer <token>
Body: { name, email?, skills?, experience?, resume_text? }
Response: { message, candidate }
```

#### Bulk Import Candidates
```
POST /api/candidates/bulk-import
Headers: Authorization: Bearer <token>
Body: { candidates: [{ name, email?, skills?, experience?, resume_text? }, ...] }
Response: { message, inserted, errors, candidates, errors_list }
```

#### Update Candidate
```
PUT /api/candidates/:id
Headers: Authorization: Bearer <token>
Body: { name?, email?, skills?, experience?, resume_text? }
Response: { message, candidate }
```

#### Delete Candidate
```
DELETE /api/candidates/:id
Headers: Authorization: Bearer <token>
Response: { message }
```

### Matches

All match endpoints require authentication.

#### Match Candidates to Job
```
POST /api/matches/job/:jobId/match
Headers: Authorization: Bearer <token>
Response: { message, job, matches, totalCandidates }
```

#### Get Matches for Job
```
GET /api/matches/job/:jobId
Headers: Authorization: Bearer <token>
Response: { job, matches, totalMatches }
```

#### Get All Matches
```
GET /api/matches
Headers: Authorization: Bearer <token>
Response: { matches: [...] }
```

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

Test files are located in `backend/tests/`.

## 📁 Project Structure

```
AIHR/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration (PostgreSQL/SQLite)
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   ├── jobs.js              # Job management routes
│   │   ├── candidates.js        # Candidate management routes
│   │   └── matches.js           # Matching engine routes
│   └── tests/
│       ├── auth.test.js         # Authentication API tests
│       └── jobs.test.js         # Jobs API tests
├── frontend/
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Layout.jsx
│   │   │   ├── ThreeScene.jsx   # Three.js scene wrapper
│   │   │   ├── FloatingShapes.jsx # 3D animated shapes
│   │   │   ├── JobForm.jsx
│   │   │   ├── CandidateForm.jsx
│   │   │   └── BulkImportModal.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx  # Authentication context
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx  # Landing page with 3D animations
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── Candidates.jsx
│   │   │   └── Matches.jsx
│   │   ├── services/
│   │   │   └── api.js           # Axios API client
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── data/                         # SQLite database (if using SQLite)
├── server.js                     # Express server entry point
├── package.json
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## 🎨 Matching Algorithm

The current matching engine uses a **keyword-based algorithm**:

1. Extracts keywords from job requirements and candidate profiles
2. Matches common technology keywords (JavaScript, Python, React, etc.)
3. Finds common words in descriptions
4. Calculates relevance score (0-100%) based on matched keywords and common words

**Future Upgrade Path**: The algorithm is designed to be easily replaced with:
- Semantic embeddings (e.g., OpenAI embeddings)
- LLM-based matching (GPT-4, Claude, etc.)
- Hybrid approaches combining keyword + semantic matching

The matching logic is isolated in `backend/routes/matches.js` for easy replacement.

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds (10)
- **JWT Authentication**: Secure token-based sessions (7-day expiry)
- **Input Validation**: express-validator for all user inputs
- **SQL Injection Prevention**: Parameterized queries
- **CORS**: Configured for secure cross-origin requests

## 🌐 Environment Variables

Create a `.env` file in the root directory:

```env
# Server
PORT=5000

# JWT Secret (change in production!)
JWT_SECRET=your-secret-key-change-in-production

# PostgreSQL (optional - leave empty for SQLite)
DATABASE_URL=
# OR
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=aihr_db
```

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify database connection (PostgreSQL running or SQLite path accessible)
- Check `.env` file exists and has correct values

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check Vite proxy configuration in `frontend/vite.config.js`
- Verify CORS settings in backend

### Database errors
- For PostgreSQL: Ensure database exists and credentials are correct
- For SQLite: Ensure `data/` directory is writable
- Check database migration logs in console

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

This is a complete, production-ready application. To extend:

1. **Upgrade Matching Engine**: Replace keyword matching in `backend/routes/matches.js` with semantic/LLM matching
2. **Add Features**: Extend routes and components as needed
3. **Improve UI**: Enhance components with additional Tailwind styling
4. **Add Tests**: Expand test coverage in `backend/tests/`

## 📧 Support

For issues or questions, please check the codebase comments - all major functions are documented.

---

**Built with ❤️ using React, Node.js, and Three.js**

