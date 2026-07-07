import type { Task, TaskStatus } from '../types';

interface TaskCardProps {
  task: Task;
  onToggleDone?: () => void;
  onEdit?: () => void;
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
  onDelete,
  onMove,
}: TaskCardProps) {
  const isDone = task.status === 'done';
  const nextStatuses: TaskStatus[] = (
    ['todo', 'in-progress', 'done'] as TaskStatus[]
  ).filter((s) => s !== task.status);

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
            onClick={onDelete}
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
