const sqlite3 = require('sqlite3').verbose();

class Task {
  constructor(id, title, description, completed, createdAt) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
    this.createdAt = createdAt;
  }

  static getAll() {
    return new Promise((resolve, reject) => {
      const db = new sqlite3.Database('./database.db');
      db.all('SELECT * FROM tasks ORDER BY created_at DESC', (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      });
    });
  }

  static create(title, description) {
    return new Promise((resolve, reject) => {
      const db = new sqlite3.Database('./database.db');
      db.run(
        'INSERT INTO tasks (title, description, completed) VALUES (?, ?, ?)',
        [title, description, 0],
        function(err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, title, description, completed: 0 });
        }
      );
    });
  }

  static updateCompleted(id, completed) {
    return new Promise((resolve, reject) => {
      const db = new sqlite3.Database('./database.db');
      db.run(
        'UPDATE tasks SET completed = ? WHERE id = ?',
        [completed, id],
        function(err) {
          if (err) return reject(err);
          if (this.changes === 0) return reject(new Error('Task not found'));
          resolve({ id, completed });
        }
      );
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      const db = new sqlite3.Database('./database.db');
      db.run('DELETE FROM tasks WHERE id = ?', [id], function(err) {
        if (err) return reject(err);
        if (this.changes === 0) return reject(new Error('Task not found'));
        resolve({ id });
      });
    });
  }
}

module.exports = Task;