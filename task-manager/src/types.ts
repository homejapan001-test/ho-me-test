export type TaskStatus = 'todo' | 'doing' | 'done'

export interface Task {
  id: string
  title: string
  status: TaskStatus
  createdAt: string // ISO文字列
  completedAt?: string // ISO文字列（完了時のみ）
}

export const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: '未着手',
  doing: '実行中',
  done: '完了',
}

export const STATUS_ORDER: TaskStatus[] = ['todo', 'doing', 'done']
