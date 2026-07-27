# Frontend - Task Manager UI

React application for task management with modern, responsive design.

## ⚡ Quick Start

```bash
npm install
npm start
```

Opens at: `http://localhost:3000`

## 📁 Project Structure

```
src/
├── App.js              # Main component
├── App.css             # App styling
├── index.js            # React entry
├── index.css           # Global styles
└── components/
    ├── TaskForm.js     # Add task form
    ├── TaskForm.css
    ├── TaskList.js     # Task container
    ├── TaskList.css
    ├── TaskItem.js     # Single task
    └── TaskItem.css
```

## 🎨 Components

### App (Main)
- Manages all state
- Fetches from API
- Handles task operations
- Shows statistics

### TaskForm
- Input for title + description
- Validation
- Submission handling

### TaskList
- Displays all tasks
- Shows empty state
- Maps to TaskItem

### TaskItem
- Single task display
- Checkbox toggle
- Delete button
- Date formatting

## 🔄 Data Flow

```
API (backend)
    ↓
App component (state)
    ↓
TaskList component
    ↓
TaskItem components (rendered)
    ↓
User interactions
    ↓
API calls
    ↓
State updates
    ↓
UI rerender
```

## 🎯 Features

✅ Add tasks
✅ Mark complete/incomplete
✅ Delete tasks
✅ View statistics
✅ Responsive design
✅ Real-time UI updates
✅ Error messages

## ⚙️ Configuration

**API URL**: Set in `.env`
```
REACT_APP_API_URL=http://localhost:5000
```

## 🎨 Styling

Uses CSS3:
- CSS Grid
- Flexbox
- CSS Variables (colors)
- Gradient backgrounds
- Responsive media queries
- Smooth transitions

## 🔗 API Integration

Fetch calls to:
- `GET /api/tasks` - Load tasks
- `POST /api/tasks` - Create task
- `PATCH /api/tasks/:id/toggle` - Toggle completion
- `DELETE /api/tasks/:id` - Delete task

## 🔄 State Management

Uses React hooks:
- `useState` - tasks, loading, error
- `useEffect` - load tasks on mount
- `async/await` - API calls

## 🚀 Build for Production

```bash
npm run build
```

Creates optimized build in `build/` folder.

## 📱 Responsive

Works on:
- Desktop browsers
- Tablets
- Mobile phones
- All modern browsers

## 🧠 Component Props

### TaskForm
- `onAddTask(title, description)` - callback

### TaskList
- `tasks` - array
- `onToggleTask(id)` - callback
- `onDeleteTask(id)` - callback

### TaskItem
- `task` - object
- `onToggle()` - callback
- `onDelete()` - callback

## ⚠️ Error Handling

Shows error messages for:
- Network errors
- API failures
- Invalid input
- Task not found

## 🎓 Learning Points

This shows:
- React functional components
- React hooks (useState, useEffect)
- Async/await patterns
- Component composition
- Props & callbacks
- Conditional rendering
- List rendering with keys
- Event handling
- CSS styling
- Responsive design

## 🚀 Enhancement Ideas

Easy additions:
1. Add task priority select
2. Add due date picker
3. Add category filter
4. Add search box
5. Add sort dropdown
6. Add localStorage
7. Add dark mode
8. Add animations

---

**Clean, modern React code!**
