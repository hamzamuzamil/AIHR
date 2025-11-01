/**
 * Candidate Management Routes
 * CRUD operations for candidate profiles
 */

const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all candidates
router.get('/', async (req, res) => {
  try {
    const candidates = await db.query(
      'SELECT * FROM candidates ORDER BY created_at DESC'
    );
    res.json({ candidates: candidates.rows });
  } catch (error) {
    console.error('Get candidates error:', error);
    res.status(500).json({ error: 'Server error fetching candidates' });
  }
});

// Get single candidate by ID
router.get('/:id', async (req, res) => {
  try {
    const candidate = await db.queryOne(
      'SELECT * FROM candidates WHERE id = $1',
      [req.params.id]
    );

    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    res.json({ candidate });
  } catch (error) {
    console.error('Get candidate error:', error);
    res.status(500).json({ error: 'Server error fetching candidate' });
  }
});

// Create new candidate
router.post('/', [
  body('name').trim().notEmpty(),
  body('email').optional().isEmail().normalizeEmail(),
  body('skills').optional().trim(),
  body('experience').optional().trim(),
  body('resume_text').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, skills, experience, resume_text } = req.body;

    const result = await db.execute(
      'INSERT INTO candidates (name, email, skills, experience, resume_text) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [name, email || null, skills || null, experience || null, resume_text || null]
    );

    const candidate = await db.queryOne(
      'SELECT * FROM candidates WHERE id = $1',
      [result.insertId]
    );

    res.status(201).json({
      message: 'Candidate created successfully',
      candidate
    });
  } catch (error) {
    console.error('Create candidate error:', error);
    res.status(500).json({ error: 'Server error creating candidate' });
  }
});

// Bulk import candidates (CSV-like data)
router.post('/bulk-import', [
  body('candidates').isArray(),
  body('candidates.*.name').trim().notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { candidates } = req.body;
    const inserted = [];
    const errors_list = [];

    for (let i = 0; i < candidates.length; i++) {
      try {
        const candidate = candidates[i];
        const result = await db.execute(
          'INSERT INTO candidates (name, email, skills, experience, resume_text) VALUES ($1, $2, $3, $4, $5) RETURNING id',
          [
            candidate.name,
            candidate.email || null,
            candidate.skills || null,
            candidate.experience || null,
            candidate.resume_text || null
          ]
        );

        const newCandidate = await db.queryOne(
          'SELECT * FROM candidates WHERE id = $1',
          [result.insertId]
        );
        inserted.push(newCandidate);
      } catch (err) {
        errors_list.push({ index: i, error: err.message });
      }
    }

    res.status(201).json({
      message: `Bulk import completed: ${inserted.length} candidates imported`,
      inserted: inserted.length,
      errors: errors_list.length,
      candidates: inserted,
      errors_list
    });
  } catch (error) {
    console.error('Bulk import error:', error);
    res.status(500).json({ error: 'Server error during bulk import' });
  }
});

// Update candidate
router.put('/:id', [
  body('name').optional().trim().notEmpty(),
  body('email').optional().isEmail().normalizeEmail(),
  body('skills').optional().trim(),
  body('experience').optional().trim(),
  body('resume_text').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const existingCandidate = await db.queryOne(
      'SELECT id FROM candidates WHERE id = $1',
      [req.params.id]
    );

    if (!existingCandidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    const { name, email, skills, experience, resume_text } = req.body;
    const updates = [];
    const values = [];
    let paramIndex = 1;

    if (name !== undefined) {
      updates.push(`name = $${paramIndex++}`);
      values.push(name);
    }
    if (email !== undefined) {
      updates.push(`email = $${paramIndex++}`);
      values.push(email);
    }
    if (skills !== undefined) {
      updates.push(`skills = $${paramIndex++}`);
      values.push(skills);
    }
    if (experience !== undefined) {
      updates.push(`experience = $${paramIndex++}`);
      values.push(experience);
    }
    if (resume_text !== undefined) {
      updates.push(`resume_text = $${paramIndex++}`);
      values.push(resume_text);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(req.params.id);

    await db.query(
      `UPDATE candidates SET ${updates.join(', ')} WHERE id = $${paramIndex}`,
      values
    );

    const candidate = await db.queryOne(
      'SELECT * FROM candidates WHERE id = $1',
      [req.params.id]
    );

    res.json({
      message: 'Candidate updated successfully',
      candidate
    });
  } catch (error) {
    console.error('Update candidate error:', error);
    res.status(500).json({ error: 'Server error updating candidate' });
  }
});

// Delete candidate
router.delete('/:id', async (req, res) => {
  try {
    const candidate = await db.queryOne(
      'SELECT id FROM candidates WHERE id = $1',
      [req.params.id]
    );

    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    await db.query('DELETE FROM candidates WHERE id = $1', [req.params.id]);

    res.json({ message: 'Candidate deleted successfully' });
  } catch (error) {
    console.error('Delete candidate error:', error);
    res.status(500).json({ error: 'Server error deleting candidate' });
  }
});

module.exports = router;

