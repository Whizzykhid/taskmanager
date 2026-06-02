import { useState, useEffect } from 'react';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  category: string;
  completed: boolean;
  createdAt: Date;
  dueDate?: Date;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [category, setCategory] = useState('Work');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [dueDate, setDueDate] = useState('');

  // Load tasks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTasks(parsed.map((t: Task) => ({
          ...t,
          createdAt: new Date(t.createdAt),
          dueDate: t.dueDate ? new Date(t.dueDate) : undefined,
        })));
      } catch (e) {
        console.error('Failed to load tasks', e);
      }
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      priority,
      category,
      completed: false,
      createdAt: new Date(),
      dueDate: dueDate ? new Date(dueDate) : undefined,
    };

    setTasks([newTask, ...tasks]);
    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('Work');
    setDueDate('');
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const categories = Array.from(new Set(tasks.map(t => t.category)));
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length,
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📋 Task Manager</h1>
        <p>Organize your work and track progress in real-time</p>
      </header>

      <div className="app-layout">
        {/* Main Content */}
        <main className="app-main">
          {/* Add Task Form */}
          <section className="card add-task-section">
            <h2>Add New Task</h2>
            <form onSubmit={addTask} className="add-task-form">
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Task title (required)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="form-input"
                />
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="form-select"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="form-select"
                >
                  {['Work', 'Personal', 'Shopping', 'Learning', ...categories].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <textarea
                  placeholder="Description (optional)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="form-input form-textarea"
                  rows={2}
                />
              </div>
              <div className="form-row">
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="form-input"
                />
                <button type="submit" className="btn btn-primary">
                  Add Task
                </button>
              </div>
            </form>
          </section>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.active}</div>
              <div className="stat-label">Active</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            <button
              className={`tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({tasks.length})
            </button>
            <button
              className={`tab ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active ({stats.active})
            </button>
            <button
              className={`tab ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({stats.completed})
            </button>
          </div>

          {/* Tasks List */}
          <section className="tasks-section">
            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <p>
                  {tasks.length === 0
                    ? '✨ No tasks yet. Add one to get started!'
                    : '✅ No tasks in this view'}
                </p>
              </div>
            ) : (
              <div className="tasks-list">
                {filteredTasks.map(task => (
                  <div
                    key={task.id}
                    className={`task-card ${task.completed ? 'completed' : ''}`}
                  >
                    <div className="task-header">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task.id)}
                        className="task-checkbox"
                      />
                      <div className="task-title-section">
                        <h3 className="task-title">{task.title}</h3>
                        {task.description && (
                          <p className="task-description">{task.description}</p>
                        )}
                      </div>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="btn btn-delete"
                        title="Delete task"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="task-footer">
                      <span
                        className="priority-badge"
                        style={{ backgroundColor: getPriorityColor(task.priority) }}
                      >
                        {task.priority}
                      </span>
                      <span className="category-badge">{task.category}</span>
                      {task.dueDate && (
                        <span className="due-date">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>

        {/* Sidebar */}
        <aside className="app-sidebar">
          <div className="card">
            <h3>Categories</h3>
            <div className="category-list">
              {['Work', 'Personal', 'Shopping', 'Learning'].map(cat => {
                const count = tasks.filter(t => t.category === cat && !t.completed).length;
                return (
                  <div key={cat} className="category-item">
                    <span>{cat}</span>
                    <span className="category-count">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card">
            <h3>Quick Tips</h3>
            <ul className="tips-list">
              <li>🎯 Set priorities to focus on what matters</li>
              <li>📅 Add due dates for better planning</li>
              <li>✅ Check off tasks as you complete them</li>
              <li>💾 Your tasks are saved locally</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
