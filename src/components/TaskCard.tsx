import { useState, useEffect } from 'react';
import type { Task, TaskStatus } from '../types';

interface TaskCardProps {
  task: Task;
  onToggleDone?: () => void;
  onEdit?: () => void;
  onSave?: (title: string, description?: string) => void;
  onCancelEdit?: () => void;
  onDelete?: () => void;
  onMove?: (newStatus: TaskStatus) => void;
}

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

export function TaskCard({
  task,
  onToggleDone,
  onEdit,
  onSave,
  onCancelEdit,
  onDelete,
  onMove,
}: TaskCardProps) {
  const isDone = task.status === 'done';
  const isEditing = task.uiState === 'editing';

  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');

  useEffect(() => {
    if (isEditing) {
      setEditTitle(task.title);
      setEditDescription(task.description || '');
    }
  }, [isEditing, task.title, task.description]);

  const nextStatuses: TaskStatus[] = (
    ['todo', 'in-progress', 'done'] as TaskStatus[]
  ).filter((s) => s !== task.status);

  const handleSave = () => {
    if (editTitle.trim() && onSave) {
      onSave(editTitle.trim(), editDescription.trim() || undefined);
    }
  };

  if (isEditing) {
    return (
      <div className="rounded border p-3 bg-white shadow-sm ring-2 ring-blue-300">
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="w-full text-sm font-medium rounded border border-gray-300 px-2 py-1 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Task title"
        />
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          className="w-full text-xs rounded border border-gray-300 px-2 py-1 mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={2}
          placeholder="Description (optional)"
        />
        <div className="flex items-center gap-1">
          <button
            onClick={handleSave}
            disabled={!editTitle.trim()}
            className="text-xs px-2 py-1 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save
          </button>
          <button
            onClick={onCancelEdit}
            className="text-xs px-2 py-1 rounded hover:bg-gray-100 text-gray-600"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded border p-3 bg-white shadow-sm ${
        isDone ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3
            className={`text-sm font-medium truncate ${
              isDone ? 'line-through text-gray-400' : 'text-gray-900'
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>
        <span
          className={`text-xs px-1.5 py-0.5 rounded-full whitespace-nowrap ${
            task.status === 'todo'
              ? 'bg-blue-100 text-blue-700'
              : task.status === 'in-progress'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-green-100 text-green-700'
          }`}
        >
          {STATUS_LABELS[task.status]}
        </span>
      </div>

      <div className="flex items-center gap-1 mt-3 border-t pt-2">
        {onToggleDone && (
          <button
            onClick={onToggleDone}
            className="text-xs px-2 py-1 rounded hover:bg-gray-100 text-gray-600"
          >
            {isDone ? 'Undo' : 'Done'}
          </button>
        )}
        {onEdit && (
          <button
            onClick={onEdit}
            className="text-xs px-2 py-1 rounded hover:bg-gray-100 text-gray-600"
          >
            Edit
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => {
              /* State-as-snapshot demo:
               * `task.title` is captured at the moment of click (the render snapshot).
               * Even if `task` is removed from state immediately by the parent,
               * this closure still holds the title from this render cycle. */
              const titleAtClick = task.title;
              setTimeout(() => {
                alert(`Deleted: "${titleAtClick}"`);
              }, 2000);
              onDelete();
            }}
            className="text-xs px-2 py-1 rounded hover:bg-red-50 text-red-600"
          >
            Delete
          </button>
        )}
        {onMove &&
          nextStatuses.map((status) => (
            <button
              key={status}
              onClick={() => onMove(status)}
              className="text-xs px-2 py-1 rounded hover:bg-gray-100 text-gray-500"
            >
              Move to {STATUS_LABELS[status]}
            </button>
          ))}
      </div>
    </div>
  );
}
