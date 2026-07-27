# Backend - Task Manager API

Express.js REST API with **in-memory storage** (no database).

## ⚡ Zero Configuration

No database setup needed! Just:
```bash
npm install
npm start
```

Server runs on: `http://localhost:5000`

## 📁 Files

| File | Purpose |
|------|---------|
| `server.js` | Express app & API routes |
| `storage.js` | In-memory data management |
| `package.json` | Dependencies |

## 📊 Storage

**storage.js** manages all data:
- Stores tasks in JavaScript arrays
- Auto-generates IDs
- Tracks timestamps
- Resets on server restart

## 🔗 API Routes

### Tasks

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| GET | `/api/tasks` | - | Array of tasks |
| GET | `/api/tasks/:id` | - | Single task |
| POST | `/api/tasks` | `{title, description?}` | Created task |
| PUT | `/api/tasks/:id` | `{title, description, completed}` | Updated task |
| PATCH | `/api/tasks/:id/toggle` | - | Updated task |
| DELETE | `/api/tasks/:id` | - | `{success: true}` |
| DELETE | `/api/tasks` | - | `{success: true}` |

### Health & Stats

| Method | Endpoint | Response |
|--------|----------|----------|
| GET | `/api/health` | Status info |
| GET | `/api/stats` | Task counts |

## 💡 Implementation

### Storage Operations

```javascript
// All operations are synchronous (in-memory)
storage.createTask(title, description)
storage.getAllTasks()
storage.getTaskById(id)
storage.updateTask(id, title, description, completed)
storage.toggleTask(id)
storage.deleteTask(id)
storage.deleteAllTasks()
storage.getStats()
```

### Error Handling

All routes include:
- Input validation
- Error try/catch blocks
- Proper HTTP status codes
- JSON error responses

## 📝 Example Requests

### Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread"
  }'
```

Response:
```json
{
  "id": 3,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-15T10:30:00.000Z"
}
```

### Get All Tasks
```bash
curl http://localhost:5000/api/tasks
```

### Toggle Task
```bash
curl -X PATCH http://localhost:5000/api/tasks/1/toggle
```

### Delete Task
```bash
curl -X DELETE http://localhost:5000/api/tasks/1
```

### Get Stats
```bash
curl http://localhost:5000/api/stats
```

## ⚙️ Configuration

**PORT**: Set via environment variable
```bash
PORT=8000 npm start
```

Default: `5000`

## 🔄 Sample Data

Server loads 2 sample tasks on startup:
- "Welcome to Task Manager"
- "Learn the app"

Delete and add your own!

## 🎯 Advantages

✅ No database setup
✅ Super fast
✅ Perfect for prototyping
✅ Clean code example
✅ Easy to understand
✅ Zero configuration
✅ Fast startup

## ⚠️ Limitations

❌ Data not persisted
❌ Lost on restart
❌ Single session only
❌ No concurrent write safety
❌ Not production-ready

## 🚀 Extending

Easy additions:
- Add persistence with localStorage (send to frontend)
- Use SQLite (just change storage.js)
- Add user authentication
- Add filtering/sorting
- Add data validation

## 📚 Stack

- Express 4.x
- Node.js 14+
- CORS enabled
- Body-parser middleware

## 🎓 Learning Notes

This is a great example of:
- API-first design
- Separation of concerns
- Stateless HTTP design
- In-memory data structures
- Error handling patterns

---

**Perfect for prototyping and learning!**
