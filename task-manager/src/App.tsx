import { useMemo, useState } from 'react'
import { useTasks } from './hooks/useTasks'
import TaskInput from './components/TaskInput'
import SearchBar from './components/SearchBar'
import StatsBar from './components/StatsBar'
import KanbanBoard from './components/KanbanBoard'

export default function App() {
  const { tasks, addTasksFromText, updateTaskStatus, updateTaskTitle, deleteTask } = useTasks()
  const [query, setQuery] = useState('')

  const filteredTasks = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (q.length === 0) return tasks
    return tasks.filter((task) => task.title.toLowerCase().includes(q))
  }, [tasks, query])

  const stats = useMemo(
    () => ({
      total: tasks.length,
      todo: tasks.filter((t) => t.status === 'todo').length,
      doing: tasks.filter((t) => t.status === 'doing').length,
      done: tasks.filter((t) => t.status === 'done').length,
    }),
    [tasks],
  )

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-lg font-bold text-gray-800">タスク管理</h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <TaskInput onAdd={addTasksFromText} />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <StatsBar {...stats} />
          <SearchBar value={query} onChange={setQuery} />
        </div>

        <KanbanBoard
          tasks={filteredTasks}
          onUpdateStatus={updateTaskStatus}
          onUpdateTitle={updateTaskTitle}
          onDelete={deleteTask}
        />
      </main>
    </div>
  )
}
