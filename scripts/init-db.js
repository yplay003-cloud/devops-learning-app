#!/usr/bin/env node

const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

console.log('Initializing database...');

const db = new sqlite3.Database('./database.db');

// Check if database exists
try {
  const stats = fs.statSync('./database.db');
  if (stats.size > 0) {
    console.log('Database already exists with', stats.size, 'bytes');
    console.log('Skipping initialization...');
    process.exit(0);
  }
} catch (err) {
  // Database doesn't exist, continue
}

db.serialize(() => {
  // Create tables
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
    if (err) {
      console.error('Error creating tasks table:', err.message);
      process.exit(1);
    }
    console.log('Tasks table created successfully');
  });

  // Insert sample tasks
  const sampleTasks = [
    ['Setup Development Environment', 'Install Node.js, npm, and project dependencies'],
    ['Create 3-Tier Application Structure', 'Design the presentation, business logic, and data tiers'],
    ['Implement RESTful API', 'Create endpoints for task CRUD operations'],
    ['Build Responsive Frontend', 'Create UI components with HTML, CSS, and JavaScript'],
    ['Test Application', 'Run integration tests and verify functionality']
  ];

  const stmt = db.prepare('INSERT INTO tasks (title, description, completed) VALUES (?, ?, ?)');

  sampleTasks.forEach(([title, description], index) => {
    if (index < 3) { // First 3 tasks completed
      stmt.run(title, description, 1, (err) => {
        if (err) {
          console.error('Error inserting sample task:', err.message);
        }
      });
    } else { // Rest are incomplete
      stmt.run(title, description, 0, (err) => {
        if (err) {
          console.error('Error inserting sample task:', err.message);
        }
      });
    }
  });

  stmt.finalize();
});

db.close((err) => {
  if (err) {
    console.error('Error closing database:', err.message);
    process.exit(1);
  }

  console.log('Database initialized successfully');
  console.log('You can now start the application with:');
  console.log('  npm start');
  console.log('or');
  console.log('  npm run dev (with hot reload)');
});

console.log('Database initialization complete.');