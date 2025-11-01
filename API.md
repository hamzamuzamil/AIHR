# AIHR API Documentation

Complete REST API documentation for the AI-Driven Recruitment Assistant backend.

**Base URL**: `http://localhost:5000/api`

All endpoints except `/auth/register` and `/auth/login` require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register New User
```http
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe",
    "role": "recruiter"
  }
}
```

---

### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe",
    "role": "recruiter"
  }
}
```

---

### Get Current User
```http
GET /auth/me
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe",
    "role": "recruiter"
  }
}
```

---

## Job Endpoints

### Get All Jobs
```http
GET /jobs
```

**Response (200):**
```json
{
  "jobs": [
    {
      "id": 1,
      "recruiter_id": 1,
      "title": "Senior Full Stack Developer",
      "description": "We are looking for...",
      "requirements": "JavaScript, React, Node.js...",
      "location": "Remote",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Get Single Job
```http
GET /jobs/:id
```

**Response (200):**
```json
{
  "job": {
    "id": 1,
    "recruiter_id": 1,
    "title": "Senior Full Stack Developer",
    "description": "...",
    "requirements": "...",
    "location": "Remote",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Create Job
```http
POST /jobs
```

**Request Body:**
```json
{
  "title": "Senior Full Stack Developer",
  "description": "We are looking for an experienced developer...",
  "requirements": "JavaScript, React, Node.js, PostgreSQL",
  "location": "Remote"
}
```

**Response (201):**
```json
{
  "message": "Job created successfully",
  "job": { ... }
}
```

---

### Update Job
```http
PUT /jobs/:id
```

**Request Body (all fields optional):**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "requirements": "Updated requirements",
  "location": "San Francisco"
}
```

**Response (200):**
```json
{
  "message": "Job updated successfully",
  "job": { ... }
}
```

---

### Delete Job
```http
DELETE /jobs/:id
```

**Response (200):**
```json
{
  "message": "Job deleted successfully"
}
```

---

## Candidate Endpoints

### Get All Candidates
```http
GET /candidates
```

**Response (200):**
```json
{
  "candidates": [
    {
      "id": 1,
      "name": "Jane Smith",
      "email": "jane@example.com",
      "skills": "JavaScript, React, Node.js",
      "experience": "5 years as Full Stack Developer",
      "resume_text": "...",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Get Single Candidate
```http
GET /candidates/:id
```

**Response (200):**
```json
{
  "candidate": { ... }
}
```

---

### Create Candidate
```http
POST /candidates
```

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "skills": "JavaScript, React, Node.js",
  "experience": "5 years as Full Stack Developer",
  "resume_text": "Full resume text here..."
}
```

**Response (201):**
```json
{
  "message": "Candidate created successfully",
  "candidate": { ... }
}
```

---

### Bulk Import Candidates
```http
POST /candidates/bulk-import
```

**Request Body:**
```json
{
  "candidates": [
    {
      "name": "John Doe",
      "email": "john@example.com",
      "skills": "Python, Django",
      "experience": "3 years"
    },
    {
      "name": "Jane Smith",
      "email": "jane@example.com",
      "skills": "JavaScript, React",
      "experience": "5 years"
    }
  ]
}
```

**Response (201):**
```json
{
  "message": "Bulk import completed: 2 candidates imported",
  "inserted": 2,
  "errors": 0,
  "candidates": [ ... ],
  "errors_list": []
}
```

---

### Update Candidate
```http
PUT /candidates/:id
```

**Request Body (all fields optional):**
```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "skills": "Updated skills",
  "experience": "Updated experience",
  "resume_text": "Updated resume"
}
```

**Response (200):**
```json
{
  "message": "Candidate updated successfully",
  "candidate": { ... }
}
```

---

### Delete Candidate
```http
DELETE /candidates/:id
```

**Response (200):**
```json
{
  "message": "Candidate deleted successfully"
}
```

---

## Match Endpoints

### Match Candidates to Job
```http
POST /matches/job/:jobId/match
```

This endpoint runs the matching algorithm for all candidates against the specified job.

**Response (200):**
```json
{
  "message": "Matching completed",
  "job": { ... },
  "matches": [
    {
      "candidate": { ... },
      "relevanceScore": 85,
      "matchedKeywords": ["JavaScript", "React", "Node.js"]
    }
  ],
  "totalCandidates": 10
}
```

---

### Get Matches for Job
```http
GET /matches/job/:jobId
```

**Response (200):**
```json
{
  "job": { ... },
  "matches": [
    {
      "matchId": 1,
      "candidate": {
        "id": 1,
        "name": "Jane Smith",
        "email": "jane@example.com",
        "skills": "JavaScript, React",
        "experience": "5 years",
        "resume_text": "..."
      },
      "relevanceScore": 85,
      "matchedKeywords": ["JavaScript", "React", "Node.js"]
    }
  ],
  "totalMatches": 10
}
```

---

### Get All Matches
```http
GET /matches
```

Returns all matches for all jobs belonging to the authenticated recruiter.

**Response (200):**
```json
{
  "matches": [
    {
      "id": 1,
      "job_id": 1,
      "job_title": "Senior Full Stack Developer",
      "candidate_name": "Jane Smith",
      "relevance_score": 85,
      "matched_keywords": "[\"JavaScript\", \"React\"]"
    }
  ]
}
```

---

## Error Responses

All endpoints may return error responses in the following format:

**400 Bad Request:**
```json
{
  "errors": [
    {
      "msg": "Invalid email",
      "param": "email",
      "location": "body"
    }
  ]
}
```

**401 Unauthorized:**
```json
{
  "error": "Access token required"
}
```

**403 Forbidden:**
```json
{
  "error": "Invalid or expired token"
}
```

**404 Not Found:**
```json
{
  "error": "Job not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Server error fetching jobs"
}
```

---

## Notes

- All timestamps are in ISO 8601 format
- JWT tokens expire after 7 days
- Password must be at least 6 characters
- Email addresses are normalized (lowercase, trimmed)
- The matching algorithm scores candidates from 0-100% based on keyword matches

