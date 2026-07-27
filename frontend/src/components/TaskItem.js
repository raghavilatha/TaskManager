import React from 'react';
import './TaskItem.css';

function TaskItem({ task, onToggle, onDelete }) {
  const createdDate = new Date(task.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          className="task-checkbox"
          aria-label="Toggle task completion"
        />
        <div className="task-text">
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          <span className="task-date">{createdDate}</span>
        </div>
      </div>
      <button
        onClick={onDelete}
        className="btn-delete"
        aria-label="Delete task"
      >
        🗑️
      </button>
    </div>
  );
}

export default TaskItem;
