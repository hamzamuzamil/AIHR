/**
 * Matching Engine Routes
 * Handles candidate-job matching logic
 */

const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

/**
 * Simple keyword-based matching algorithm
 * This is a placeholder that can be upgraded to semantic matching/LLM-based later
 */
function calculateMatch(jobRequirements, candidateProfile) {
  // Extract keywords from job requirements (simple text matching)
  const jobText = jobRequirements.toLowerCase();
  const candidateText = `${(candidateProfile.skills || '').toLowerCase()} ${(candidateProfile.experience || '').toLowerCase()} ${(candidateProfile.resume_text || '').toLowerCase()}`;

  // Common tech keywords for matching
  const keywords = [
    'javascript', 'python', 'java', 'react', 'node', 'sql', 'mongodb', 'postgresql',
    'aws', 'docker', 'kubernetes', 'git', 'api', 'rest', 'graphql', 'typescript',
    'html', 'css', 'angular', 'vue', 'express', 'django', 'flask', 'spring',
    'machine learning', 'ai', 'data science', 'frontend', 'backend', 'full stack',
    'agile', 'scrum', 'devops', 'ci/cd', 'testing', 'qa', 'ux', 'ui'
  ];

  let matchedKeywords = [];
  let matchCount = 0;

  keywords.forEach(keyword => {
    if (jobText.includes(keyword) && candidateText.includes(keyword)) {
      matchedKeywords.push(keyword);
      matchCount++;
    }
  });

  // Also check for any common words (basic keyword extraction)
  const jobWords = jobText.split(/\s+/).filter(w => w.length > 4);
  const candidateWords = candidateText.split(/\s+/).filter(w => w.length > 4);
  const commonWords = jobWords.filter(word => candidateWords.includes(word));
  
  matchedKeywords = [...new Set([...matchedKeywords, ...commonWords.slice(0, 10)])];

  // Calculate score (0-100)
  // Base score on keyword matches and common words
  const keywordScore = (matchedKeywords.length / Math.max(keywords.length, 20)) * 60;
  const commonWordsScore = Math.min((commonWords.length / Math.max(jobWords.length, 10)) * 40, 40);
  const relevanceScore = Math.min(Math.round(keywordScore + commonWordsScore), 100);

  return {
    relevanceScore,
    matchedKeywords: matchedKeywords.slice(0, 15) // Limit to top 15
  };
}

// Match candidates to a specific job
router.post('/job/:jobId/match', async (req, res) => {
  try {
    // Verify job exists and belongs to user
    const job = await db.queryOne(
      'SELECT * FROM jobs WHERE id = $1 AND recruiter_id = $2',
      [req.params.jobId, req.user.id]
    );

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Get all candidates
    const candidatesResult = await db.query('SELECT * FROM candidates');
    const candidates = candidatesResult.rows;

    // Match each candidate
    const matches = [];
    for (const candidate of candidates) {
      const matchResult = calculateMatch(job.requirements, candidate);

      // Check if match already exists
      const existingMatch = await db.queryOne(
        'SELECT * FROM matches WHERE job_id = $1 AND candidate_id = $2',
        [job.id, candidate.id]
      );

      if (existingMatch) {
        // Update existing match
        await db.query(
          'UPDATE matches SET relevance_score = $1, matched_keywords = $2, created_at = CURRENT_TIMESTAMP WHERE id = $3',
          [matchResult.relevanceScore, JSON.stringify(matchResult.matchedKeywords), existingMatch.id]
        );
      } else {
        // Create new match
        await db.execute(
          'INSERT INTO matches (job_id, candidate_id, relevance_score, matched_keywords) VALUES ($1, $2, $3, $4)',
          [job.id, candidate.id, matchResult.relevanceScore, JSON.stringify(matchResult.matchedKeywords)]
        );
      }

      matches.push({
        candidate,
        relevanceScore: matchResult.relevanceScore,
        matchedKeywords: matchResult.matchedKeywords
      });
    }

    // Sort by relevance score (highest first)
    matches.sort((a, b) => b.relevanceScore - a.relevanceScore);

    res.json({
      message: 'Matching completed',
      job,
      matches,
      totalCandidates: matches.length
    });
  } catch (error) {
    console.error('Match error:', error);
    res.status(500).json({ error: 'Server error during matching' });
  }
});

// Get matches for a specific job
router.get('/job/:jobId', async (req, res) => {
  try {
    // Verify job exists and belongs to user
    const job = await db.queryOne(
      'SELECT * FROM jobs WHERE id = $1 AND recruiter_id = $2',
      [req.params.jobId, req.user.id]
    );

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Get all matches for this job
    const matchesResult = await db.query(
      `SELECT m.*, c.name, c.email, c.skills, c.experience, c.resume_text 
       FROM matches m 
       JOIN candidates c ON m.candidate_id = c.id 
       WHERE m.job_id = $1 
       ORDER BY m.relevance_score DESC`,
      [job.id]
    );

    const matches = matchesResult.rows.map(match => ({
      matchId: match.id,
      candidate: {
        id: match.candidate_id,
        name: match.name,
        email: match.email,
        skills: match.skills,
        experience: match.experience,
        resume_text: match.resume_text
      },
      relevanceScore: match.relevance_score,
      matchedKeywords: match.matched_keywords ? JSON.parse(match.matched_keywords) : []
    }));

    res.json({
      job,
      matches,
      totalMatches: matches.length
    });
  } catch (error) {
    console.error('Get matches error:', error);
    res.status(500).json({ error: 'Server error fetching matches' });
  }
});

// Get all matches for the recruiter's jobs
router.get('/', async (req, res) => {
  try {
    const matchesResult = await db.query(
      `SELECT m.*, j.title as job_title, j.id as job_id, c.name as candidate_name, c.email, c.skills
       FROM matches m
       JOIN jobs j ON m.job_id = j.id
       JOIN candidates c ON m.candidate_id = c.id
       WHERE j.recruiter_id = $1
       ORDER BY m.relevance_score DESC, j.title ASC`,
      [req.user.id]
    );

    res.json({
      matches: matchesResult.rows
    });
  } catch (error) {
    console.error('Get all matches error:', error);
    res.status(500).json({ error: 'Server error fetching matches' });
  }
});

module.exports = router;

