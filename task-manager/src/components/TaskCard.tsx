import { useState } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { Task } from '../types'

interface Props {
  task: Task
  onUpdateTitle: (id: string, title: string) => void
  onDelete: (id: string) => void
}

function formatDateTime(iso: string): string {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`
}

export default function TaskCard({ task, onUpdateTitle, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(task.title)

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    disabled: isEditing,
  })

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 50,
      }
    : undefined

  const handleSave = () => {
    setIsEditing(false)
    if (draftTitle.trim().length === 0) {
      setDraftTitle(task.title)
      return
    }
    onUpdateTitle(task.id, draftTitle)
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (window.confirm('このタスクを削除しますか？')) {
      onDelete(task.id)
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-white border border-gray-200 rounded-md p-3 shadow-sm hover:shadow-md transition-shadow ${
        isDragging ? 'opacity-50' : ''
      }`}
      {...attributes}
      {...listeners}
    >
      <div className="flex items-start justify-between gap-2">
        {isEditing ? (
          <input
            autoFocus
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave()
              if (e.key === 'Escape') {
                setDraftTitle(task.title)
                setIsEditing(false)
              }
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="flex-1 text-sm border border-blue-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        ) : (
          <p
            onClick={(e) => {
              e.stopPropagation()
              setIsEditing(true)
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="flex-1 text-sm text-gray-800 cursor-text break-words"
            title="クリックして編集"
          >
            {task.title}
          </p>
        )}
        <button
          onClick={handleDelete}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="削除"
          className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity shrink-0"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div className="mt-2 text-xs text-gray-400 space-y-0.5">
        <p>作成: {formatDateTime(task.createdAt)}</p>
        {task.completedAt && <p>完了: {formatDateTime(task.completedAt)}</p>}
      </div>
    </div>
  )
}
