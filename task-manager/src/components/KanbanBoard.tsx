import { useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { Task, TaskStatus, STATUS_ORDER } from '../types'
import KanbanColumn from './KanbanColumn'
import TaskCard from './TaskCard'

interface Props {
  tasks: Task[]
  onUpdateStatus: (id: string, status: TaskStatus) => void
  onUpdateTitle: (id: string, title: string) => void
  onDelete: (id: string) => void
}

export default function KanbanBoard({ tasks, onUpdateStatus, onUpdateTitle, onDelete }: Props) {
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  // PointerSensor: PC（マウス）操作用 / TouchSensor: スマホ（タッチ）操作用
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } }),
  )

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id)
    setActiveTask(task ?? null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTask(null)
    if (!over) return
    const newStatus = over.id as TaskStatus
    onUpdateStatus(active.id as string, newStatus)
  }

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STATUS_ORDER.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={tasks.filter((t) => t.status === status)}
            onUpdateTitle={onUpdateTitle}
            onDelete={onDelete}
          />
        ))}
      </div>
      <DragOverlay>
        {activeTask ? (
          <div className="rotate-1">
            <TaskCard task={activeTask} onUpdateTitle={() => {}} onDelete={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
