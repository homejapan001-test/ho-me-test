import { useCallback, useEffect, useState } from 'react'
import { Task, TaskStatus } from '../types'

const STORAGE_KEY = 'task-manager:tasks'

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Task[]
  } catch {
    // 壊れたデータが入っていた場合は空配列で復旧する
    return []
  }
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks())

  // tasksが変化するたびにlocalStorageへ自動保存する
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // 保存に失敗しても画面は動作を続ける（容量超過など）
    }
  }, [tasks])

  // 複数行のテキストを改行で分割し、空行を無視して一括登録する
  const addTasksFromText = useCallback((text: string) => {
    const lines = text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)

    if (lines.length === 0) return

    const now = new Date().toISOString()
    const newTasks: Task[] = lines.map((title) => ({
      id: generateId(),
      title,
      status: 'todo',
      createdAt: now,
    }))

    // 新規タスクは上部（最新）に表示する
    setTasks((prev) => [...newTasks, ...prev])
  }, [])

  const updateTaskStatus = useCallback((id: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task
        if (task.status === status) return task

        if (status === 'done') {
          return { ...task, status, completedAt: new Date().toISOString() }
        }
        // 完了から戻した場合は完了日時をクリアする
        return { ...task, status, completedAt: undefined }
      }),
    )
  }, [])

  const updateTaskTitle = useCallback((id: string, title: string) => {
    const trimmed = title.trim()
    if (trimmed.length === 0) return
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title: trimmed } : task)),
    )
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }, [])

  return { tasks, addTasksFromText, updateTaskStatus, updateTaskTitle, deleteTask }
}
