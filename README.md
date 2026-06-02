# 📋 Task Manager

A modern, fully functional task management application built with React, TypeScript, and Vite. Manage your work efficiently with intuitive task organization, prioritization, and real-time progress tracking.

## ✨ Features

- ✅ **CRUD Operations** - Create, read, update, and delete tasks
- 🎯 **Priority Levels** - Set tasks as Low, Medium, or High priority
- 📂 **Task Categories** - Organize tasks by Work, Personal, Shopping, Learning, or custom categories
- 🔍 **Smart Filtering** - Filter tasks by All, Active, or Completed status
- 📅 **Due Dates** - Set and track task deadlines
- 📝 **Descriptions** - Add detailed task descriptions
- 💾 **Persistent Storage** - Tasks automatically saved to browser's localStorage
- 📊 **Real-time Stats** - Track total, active, and completed tasks
- 🎨 **Modern UI** - Beautiful gradient design with responsive layout
- 🧪 **Comprehensive Tests** - Full test coverage with 8 passing tests

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Format code
npm run format

# Lint code
npm run lint
```

## 📁 Project Structure

```
src/
├── App.tsx                    # Main application component with all features
├── App.test.tsx               # Unit tests
├── App.integration.test.tsx   # Integration tests
├── styles.css                 # Complete styling
├── main.tsx                   # React entry point
├── vite-env.d.ts             # TypeScript declarations for Vite
├── vitest.setup.ts           # Test setup configuration
└── devopsData.ts             # Legacy data (can be removed)

Configuration:
├── vite.config.ts            # Vite configuration
├── vitest.config.ts          # Vitest configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## 🎯 How to Use

1. **Add a Task:**
   - Enter task title (required)
   - Select priority (Low, Medium, High)
   - Choose category or create a new one
   - Add optional description and due date
   - Click "Add Task"

2. **Manage Tasks:**
   - ✓ Click checkbox to mark task complete
   - 🗑️ Click ✕ button to delete task
   - 📂 View category breakdown in sidebar

3. **Filter Tasks:**
   - Click "All" to view all tasks
   - Click "Active" to see incomplete tasks
   - Click "Completed" to view finished tasks

4. **Track Progress:**
   - View stats dashboard showing total, active, and completed counts
   - Monitor category breakdowns
   - Check sidebar for quick tips

## 🧪 Testing

The application includes comprehensive test coverage:

```bash
npm test
```

**Test Files:**
- `App.test.tsx` - Unit tests (3 tests)
- `App.integration.test.tsx` - Integration tests (5 tests)

**Test Coverage:**
- ✓ Renders task manager title
- ✓ Renders add task form
- ✓ Displays stats section
- ✓ Allows adding new tasks
- ✓ Allows marking tasks as complete
- ✓ Displays task with priority and category
- ✓ Filters tasks by status
- ✓ Renders the main title

All tests passing: **8/8 ✅**

## 💻 Tech Stack

- **Frontend:** React 18.3 + TypeScript 5.5
- **Build Tool:** Vite 5.4
- **Testing:** Vitest 4.1 + React Testing Library 14.0
- **Styling:** CSS3 with gradients and responsive design
- **State Management:** React Hooks (useState, useEffect)
- **Storage:** Browser localStorage API

## 🔧 Development

```bash
# Install dependencies
npm install

# Start dev server with hot reload
npm run dev

# Run tests in watch mode
npm run test:watch

# Build production bundle
npm run build

# Preview production build
npm run preview

# Format code with Prettier
npm run format

# Lint with ESLint
npm run lint

# Build Docker image
npm run docker:build
```

## 📦 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 💾 Data Persistence

Tasks are automatically saved to browser's localStorage:
```javascript
// Automatically saved as JSON
localStorage.setItem('tasks', JSON.stringify(tasks))
```

To clear stored tasks, open browser DevTools and run:
```javascript
localStorage.clear()
```

## 🐳 Docker

Build and run the application in a Docker container:

```bash
npm run docker:build
docker run -p 3000:3000 devops-lifecycle-app
```

## 📝 Git Workflow

```bash
# Add files
git add .

# Commit changes
git commit -m "feat: add new feature"

# Push to remote
git push origin main
```

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/new-feature`
2. Make your changes
3. Run tests: `npm test`
4. Format code: `npm run format`
5. Commit: `git commit -m "feat: add new feature"`
6. Push: `git push origin feature/new-feature`
7. Create a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details

## 🎓 Learning Resources

This project demonstrates:
- React best practices with hooks
- TypeScript for type safety
- Component composition and state management
- Testing React applications
- Modern CSS with gradients and flexbox
- Local storage and persistence
- Form handling and validation
- Performance optimization

## 🚀 Future Enhancements

- [ ] Task editing functionality
- [ ] Recurring/recurring tasks
- [ ] Task tags and labels
- [ ] Search functionality
- [ ] Dark mode theme
- [ ] Export tasks to CSV/JSON
- [ ] Task reminders/notifications
- [ ] Drag and drop reordering
- [ ] Multi-device sync with backend
- [ ] User authentication and cloud storage
