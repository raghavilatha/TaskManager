import React, { useState } from 'react';
import './TaskForm.css';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }

    onAddTask(title, description);
    setTitle('');
    setDescription('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          placeholder="What do you need to do?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-title"
        />
      </div>

      <div className="form-group">
        <textarea
          placeholder="Add optional description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input-description"
          rows="2"
        />
      </div>

      <button type="submit" className="btn-add">
        ➕ Add Task
      </button>
    </form>
  );
}

export default TaskForm;
