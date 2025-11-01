/**
 * Jobs API Tests
 */

const request = require('supertest');
const app = require('../../server');
const db = require('../config/database');

describe('Jobs API', () => {
  let authToken;
  let testJobId;
  const testUser = {
    email: 'jobtest@example.com',
    password: 'testpass123',
    name: 'Job Test User'
  };

  beforeAll(async () => {
    await db.initialize();
    // Register and login
    await request(app).post('/api/auth/register').send(testUser);
    const loginRes = await request(app).post('/api/auth/login').send(testUser);
    authToken = loginRes.body.token;
  });

  afterAll(async () => {
    const client = db.getClient();
    if (db.getDbType() === 'postgresql') {
      await client.query('DELETE FROM users WHERE email = $1', [testUser.email]);
      await client.end();
    } else {
      await client.close();
    }
  });

  describe('POST /api/jobs', () => {
    it('should create a new job', async () => {
      const newJob = {
        title: 'Senior Full Stack Developer',
        description: 'We are looking for an experienced developer',
        requirements: 'JavaScript, React, Node.js, PostgreSQL',
        location: 'Remote'
      };

      const res = await request(app)
        .post('/api/jobs')
        .set('Authorization', `Bearer ${authToken}`)
        .send(newJob)
        .expect(201);

      expect(res.body).toHaveProperty('job');
      expect(res.body.job.title).toBe(newJob.title);
      testJobId = res.body.job.id;
    });

    it('should reject job creation without authentication', async () => {
      await request(app)
        .post('/api/jobs')
        .send({ title: 'Test Job' })
        .expect(401);
    });
  });

  describe('GET /api/jobs', () => {
    it('should get all jobs for the user', async () => {
      const res = await request(app)
        .get('/api/jobs')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(res.body).toHaveProperty('jobs');
      expect(Array.isArray(res.body.jobs)).toBe(true);
    });
  });

  describe('GET /api/jobs/:id', () => {
    it('should get a specific job', async () => {
      const res = await request(app)
        .get(`/api/jobs/${testJobId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(res.body).toHaveProperty('job');
      expect(res.body.job.id).toBe(testJobId);
    });
  });

  describe('PUT /api/jobs/:id', () => {
    it('should update a job', async () => {
      const updates = {
        title: 'Updated Job Title',
        location: 'San Francisco'
      };

      const res = await request(app)
        .put(`/api/jobs/${testJobId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updates)
        .expect(200);

      expect(res.body.job.title).toBe(updates.title);
      expect(res.body.job.location).toBe(updates.location);
    });
  });

  describe('DELETE /api/jobs/:id', () => {
    it('should delete a job', async () => {
      await request(app)
        .delete(`/api/jobs/${testJobId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
    });
  });
});

