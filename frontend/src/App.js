import React, { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Fetch tasks from API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/tasks`);
      if (!response.ok) throw new Error('Failed to fetch tasks');
      const data = await response.json();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new task
  const handleAddTask = async (title, description) => {
    try {
      const response = await fetch(`${API_URL}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
      });
      if (!response.ok) throw new Error('Failed to create task');
      const newTask = await response.json();
      setTasks([newTask, ...tasks]);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error creating task:', err);
    }
  };

  // Toggle task completion
  const handleToggleTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}/toggle`, {
        method: 'PATCH'
      });
      if (!response.ok) throw new Error('Failed to toggle task');
      const updatedTask = await response.json();
      
      // Update local state
      setTasks(tasks.map(task =>
        task.id === id ? updatedTask : task
      ));
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error toggling task:', err);
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete task');
      
      // Update local state
      setTasks(tasks.filter(task => task.id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error deleting task:', err);
    }
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>📋 Task Manager</h1>
          <p className="subtitle">Simple task management (in-memory storage)</p>
        </header>

        {error && <div className="error-message">{error}</div>}

        <TaskForm onAddTask={handleAddTask} />

        <div className="stats">
          <p>Total Tasks: <strong>{tasks.length}</strong></p>
          <p>Completed: <strong>{completedCount}</strong></p>
          <p>Pending: <strong>{tasks.length - completedCount}</strong></p>
        </div>

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        )}
      </div>
    </div>
  );
}

export default App;
