import { useDroppable } from '@dnd-kit/core'
import { Task, TaskStatus, STATUS_LABEL } from '../types'
import TaskCard from './TaskCard'

interface Props {
  status: TaskStatus
  tasks: Task[]
  onUpdateTitle: (id: string, title: string) => void
  onDelete: (id: string) => void
}

const COLUMN_STYLE: Record<TaskStatus, { bg: string; border: string; dot: string }> = {
  todo: { bg: 'bg-gray-50', border: 'border-gray-300', dot: 'bg-gray-400' },
  doing: { bg: 'bg-orange-50', border: 'border-orange-300', dot: 'bg-orange-400' },
  done: { bg: 'bg-green-50', border: 'border-green-300', dot: 'bg-green-500' },
}

export default function KanbanColumn({ status, tasks, onUpdateTitle, onDelete }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: status })
  const style = COLUMN_STYLE[status]

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col rounded-lg border-2 ${style.border} ${style.bg} p-3 min-h-[200px] transition-colors ${
        isOver ? 'ring-2 ring-blue-400' : ''
      }`}
    >
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
        <h2 className="font-semibold text-gray-700 text-sm">{STATUS_LABEL[status]}</h2>
        <span className="ml-auto text-xs text-gray-500 bg-white rounded-full px-2 py-0.5 border border-gray-200">
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-col gap-2 flex-1">
        {tasks.length === 0 && (
          <p className="text-xs text-gray-400 text-center py-6">タスクがありません</p>
        )}
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onUpdateTitle={onUpdateTitle} onDelete={onDelete} />
        ))}
      </div>
    </div>
  )
}
