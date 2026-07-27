// In-Memory Task Storage
// Data is stored in memory during session, cleared on restart

let taskId = 1;
let tasks = [];

// Initialize with sample data
function initializeSampleData() {
  tasks = [
    {
      id: 1,
      title: 'Welcome to Task Manager',
      description: 'This is a sample task. Create, edit, and delete tasks!',
      completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Learn the app',
      description: 'Explore all features of the task manager',
      completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ];
  taskId = 3;
}

// Get all tasks
const getAllTasks = () => {
  return JSON.parse(JSON.stringify(tasks)); // Return copy to prevent external modification
};

// Get task by ID
const getTaskById = (id) => {
  const task = tasks.find(t => t.id === parseInt(id));
  return task ? JSON.parse(JSON.stringify(task)) : null;
};

// Create new task
const createTask = (title, description = '') => {
  const newTask = {
    id: taskId++,
    title,
    description,
    completed: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  tasks.push(newTask);
  return JSON.parse(JSON.stringify(newTask));
};

// Update task
const updateTask = (id, title, description, completed) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
  if (taskIndex === -1) return false;

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title,
    description,
    completed: completed ? true : false,
    updated_at: new Date().toISOString()
  };
  return true;
};

// Toggle task completion
const toggleTask = (id) => {
  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) return false;

  task.completed = !task.completed;
  task.updated_at = new Date().toISOString();
  return true;
};

// Delete task
const deleteTask = (id) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
  if (taskIndex === -1) return false;

  tasks.splice(taskIndex, 1);
  return true;
};

// Delete all tasks
const deleteAllTasks = () => {
  tasks = [];
  taskId = 1;
  return true;
};

// Get statistics
const getStats = () => {
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  };
};

// Initialize on load
initializeSampleData();

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
  deleteAllTasks,
  getStats,
  initializeSampleData
};
