/**
 * Job Management Routes
 * CRUD operations for job postings
 */

const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all jobs for the logged-in recruiter
router.get('/', async (req, res) => {
  try {
    const jobs = await db.query(
      'SELECT * FROM jobs WHERE recruiter_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json({ jobs: jobs.rows });
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ error: 'Server error fetching jobs' });
  }
});

// Get single job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await db.queryOne(
      'SELECT * FROM jobs WHERE id = $1 AND recruiter_id = $2',
      [req.params.id, req.user.id]
    );

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json({ job });
  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({ error: 'Server error fetching job' });
  }
});

// Create new job
router.post('/', [
  body('title').trim().notEmpty(),
  body('description').trim().notEmpty(),
  body('requirements').trim().notEmpty(),
  body('location').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, requirements, location } = req.body;

    const result = await db.execute(
      'INSERT INTO jobs (recruiter_id, title, description, requirements, location) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [req.user.id, title, description, requirements, location || null]
    );

    const job = await db.queryOne(
      'SELECT * FROM jobs WHERE id = $1',
      [result.insertId]
    );

    res.status(201).json({
      message: 'Job created successfully',
      job
    });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ error: 'Server error creating job' });
  }
});

// Update job
router.put('/:id', [
  body('title').optional().trim().notEmpty(),
  body('description').optional().trim().notEmpty(),
  body('requirements').optional().trim().notEmpty(),
  body('location').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Verify job belongs to user
    const existingJob = await db.queryOne(
      'SELECT id FROM jobs WHERE id = $1 AND recruiter_id = $2',
      [req.params.id, req.user.id]
    );

    if (!existingJob) {
      return res.status(404).json({ error: 'Job not found' });
    }

    const { title, description, requirements, location } = req.body;
    const updates = [];
    const values = [];
    let paramIndex = 1;

    if (title !== undefined) {
      updates.push(`title = $${paramIndex++}`);
      values.push(title);
    }
    if (description !== undefined) {
      updates.push(`description = $${paramIndex++}`);
      values.push(description);
    }
    if (requirements !== undefined) {
      updates.push(`requirements = $${paramIndex++}`);
      values.push(requirements);
    }
    if (location !== undefined) {
      updates.push(`location = $${paramIndex++}`);
      values.push(location);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(req.params.id);

    await db.query(
      `UPDATE jobs SET ${updates.join(', ')} WHERE id = $${paramIndex}`,
      values
    );

    const job = await db.queryOne(
      'SELECT * FROM jobs WHERE id = $1',
      [req.params.id]
    );

    res.json({
      message: 'Job updated successfully',
      job
    });
  } catch (error) {
    console.error('Update job error:', error);
    res.status(500).json({ error: 'Server error updating job' });
  }
});

// Delete job
router.delete('/:id', async (req, res) => {
  try {
    // Verify job belongs to user
    const job = await db.queryOne(
      'SELECT id FROM jobs WHERE id = $1 AND recruiter_id = $2',
      [req.params.id, req.user.id]
    );

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    await db.query('DELETE FROM jobs WHERE id = $1', [req.params.id]);

    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Delete job error:', error);
    res.status(500).json({ error: 'Server error deleting job' });
  }
});

module.exports = router;

