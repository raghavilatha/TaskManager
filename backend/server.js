const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const storage = require('./storage');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes

// GET all tasks
app.get('/api/tasks', (req, res) => {
  try {
    const tasks = storage.getAllTasks();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET task by ID
app.get('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const task = storage.getTaskById(id);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new task
app.post('/api/tasks', (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }

    const task = storage.createTask(title, description || '');
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update task
app.put('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }

    const success = storage.updateTask(id, title, description || '', completed);
    
    if (!success) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const task = storage.getTaskById(id);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH toggle task completion
app.patch('/api/tasks/:id/toggle', (req, res) => {
  try {
    const { id } = req.params;
    const success = storage.toggleTask(id);
    
    if (!success) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const task = storage.getTaskById(id);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE task
app.delete('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const success = storage.deleteTask(id);
    
    if (!success) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE all tasks
app.delete('/api/tasks', (req, res) => {
  try {
    storage.deleteAllTasks();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET statistics
app.get('/api/stats', (req, res) => {
  try {
    const stats = storage.getStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    storage: 'in-memory',
    note: 'Data is not persisted to disk'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n═══════════════════════════════════════`);
  console.log(`   Task Manager API (In-Memory)`);
  console.log(`═══════════════════════════════════════`);
  console.log(`📡 Server: http://localhost:${PORT}`);
  console.log(`🏥 Health: http://localhost:${PORT}/api/health`);
  console.log(`📋 API:    http://localhost:${PORT}/api/tasks`);
  console.log(`💾 Storage: In-Memory (no database)`);
  console.log(`⚠️  Note: Data resets on server restart`);
  console.log(`═══════════════════════════════════════\n`);
});
