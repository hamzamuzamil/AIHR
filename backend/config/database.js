/**
 * Database Configuration and Initialization
 * Supports PostgreSQL (preferred) or SQLite (fallback)
 */

require('dotenv').config();

let db;
let dbType = 'postgresql';

// Try PostgreSQL first, fallback to SQLite
const pg = require('pg');

class Database {
  constructor() {
    this.client = null;
    this.isInitialized = false;
  }

  async initialize() {
    try {
      // Try PostgreSQL connection
      if (process.env.DATABASE_URL || (process.env.DB_HOST && process.env.DB_USER)) {
        const pgConfig = process.env.DATABASE_URL || {
          host: process.env.DB_HOST || 'localhost',
          port: process.env.DB_PORT || 5432,
          user: process.env.DB_USER || 'postgres',
          password: process.env.DB_PASSWORD || 'postgres',
          database: process.env.DB_NAME || 'aihr_db'
        };
        
        this.client = new pg.Client(
          typeof pgConfig === 'string' ? { connectionString: pgConfig } : pgConfig
        );
        await this.client.connect();
        console.log('✅ Connected to PostgreSQL database');
        await this.createTables();
        this.isInitialized = true;
        return;
      }
    } catch (pgError) {
      console.warn('⚠️  PostgreSQL connection failed, trying SQLite fallback...');
    }

    // Fallback to SQLite
    try {
      const sqlite3 = require('sqlite3').verbose();
      const { open } = require('sqlite');
      const path = require('path');
      
      const dbPath = path.join(__dirname, '../../data/aihr.db');
      const { existsSync, mkdirSync } = require('fs');
      const dbDir = path.dirname(dbPath);
      
      if (!existsSync(dbDir)) {
        mkdirSync(dbDir, { recursive: true });
      }

      db = await open({
        filename: dbPath,
        driver: sqlite3.Database
      });

      dbType = 'sqlite';
      console.log('✅ Connected to SQLite database');
      await this.createTablesSQLite();
      this.isInitialized = true;
    } catch (sqliteError) {
      console.error('❌ Both PostgreSQL and SQLite initialization failed');
      throw sqliteError;
    }
  }

  async createTables() {
    if (dbType === 'postgresql' && this.client) {
      const createUsersTable = `
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password_hash VARCHAR(255) NOT NULL,
          name VARCHAR(255) NOT NULL,
          role VARCHAR(50) DEFAULT 'recruiter',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `;

      const createJobsTable = `
        CREATE TABLE IF NOT EXISTS jobs (
          id SERIAL PRIMARY KEY,
          recruiter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          title VARCHAR(255) NOT NULL,
          description TEXT NOT NULL,
          requirements TEXT NOT NULL,
          location VARCHAR(255),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `;

      const createCandidatesTable = `
        CREATE TABLE IF NOT EXISTS candidates (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255),
          resume_text TEXT,
          skills TEXT,
          experience TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `;

      const createMatchesTable = `
        CREATE TABLE IF NOT EXISTS matches (
          id SERIAL PRIMARY KEY,
          job_id INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
          candidate_id INTEGER NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
          relevance_score DECIMAL(5,2) NOT NULL,
          matched_keywords TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          UNIQUE(job_id, candidate_id)
        );
      `;

      await this.client.query(createUsersTable);
      await this.client.query(createJobsTable);
      await this.client.query(createCandidatesTable);
      await this.client.query(createMatchesTable);

      // Create indexes for performance
      await this.client.query('CREATE INDEX IF NOT EXISTS idx_jobs_recruiter ON jobs(recruiter_id);');
      await this.client.query('CREATE INDEX IF NOT EXISTS idx_matches_job ON matches(job_id);');
      await this.client.query('CREATE INDEX IF NOT EXISTS idx_matches_candidate ON matches(candidate_id);');

      console.log('✅ PostgreSQL tables created/verified');
    }
  }

  async createTablesSQLite() {
    if (dbType === 'sqlite' && db) {
      await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          name TEXT NOT NULL,
          role TEXT DEFAULT 'recruiter',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
      `);

      await db.exec(`
        CREATE TABLE IF NOT EXISTS jobs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recruiter_id INTEGER NOT NULL,
          title TEXT NOT NULL,
          description TEXT NOT NULL,
          requirements TEXT NOT NULL,
          location TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recruiter_id) REFERENCES users(id) ON DELETE CASCADE
        );
      `);

      await db.exec(`
        CREATE TABLE IF NOT EXISTS candidates (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT,
          resume_text TEXT,
          skills TEXT,
          experience TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
      `);

      await db.exec(`
        CREATE TABLE IF NOT EXISTS matches (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          job_id INTEGER NOT NULL,
          candidate_id INTEGER NOT NULL,
          relevance_score REAL NOT NULL,
          matched_keywords TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
          FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
          UNIQUE(job_id, candidate_id)
        );
      `);

      await db.exec('CREATE INDEX IF NOT EXISTS idx_jobs_recruiter ON jobs(recruiter_id);');
      await db.exec('CREATE INDEX IF NOT EXISTS idx_matches_job ON matches(job_id);');
      await db.exec('CREATE INDEX IF NOT EXISTS idx_matches_candidate ON matches(candidate_id);');

      console.log('✅ SQLite tables created/verified');
    }

  }

  // Convert PostgreSQL parameter syntax ($1, $2) to SQLite (?)
  // Also remove RETURNING clause for SQLite
  convertSqlForDb(sql) {
    if (dbType === 'sqlite') {
      // Remove RETURNING clause (SQLite doesn't support it)
      sql = sql.replace(/\s+RETURNING\s+.*$/i, '');
      // Convert $1, $2, etc. to ?
      return sql.replace(/\$\d+/g, '?');
    }
    return sql;
  }

  async query(sql, params = []) {
    sql = this.convertSqlForDb(sql);
    if (dbType === 'postgresql' && this.client) {
      const result = await this.client.query(sql, params);
      return { rows: result.rows, rowCount: result.rowCount };
    } else if (dbType === 'sqlite' && db) {
      const result = await db.all(sql, params);
      return { rows: result, rowCount: result.length };
    }
    throw new Error('Database not initialized');
  }

  async queryOne(sql, params = []) {
    sql = this.convertSqlForDb(sql);
    if (dbType === 'postgresql' && this.client) {
      const result = await this.client.query(sql, params);
      return result.rows[0] || null;
    } else if (dbType === 'sqlite' && db) {
      const result = await db.get(sql, params);
      return result || null;
    }
    throw new Error('Database not initialized');
  }

  async execute(sql, params = []) {
    const originalSql = sql;
    sql = this.convertSqlForDb(sql);
    
    if (dbType === 'postgresql' && this.client) {
      // PostgreSQL supports RETURNING, keep original SQL
      const result = await this.client.query(originalSql, params);
      return { insertId: result.rows[0]?.id, rowCount: result.rowCount };
    } else if (dbType === 'sqlite' && db) {
      // SQLite: RETURNING removed by convertSqlForDb, use lastID
      const result = await db.run(sql, params);
      return { insertId: result.lastID, rowCount: result.changes };
    }
    throw new Error('Database not initialized');
  }

  getClient() {
    if (dbType === 'postgresql') return this.client;
    return db;
  }

  getDbType() {
    return dbType;
  }
}

module.exports = new Database();

