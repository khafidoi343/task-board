import type { Task, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';

interface ColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onToggleDone?: (taskId: string) => void;
  onEdit?: (taskId: string) => void;
  onSave?: (taskId: string, title: string, description?: string) => void;
  onCancelEdit?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
  onMove?: (taskId: string, newStatus: TaskStatus) => void;
}

export function Column({
  title,
  tasks,
  onToggleDone,
  onEdit,
  onSave,
  onCancelEdit,
  onDelete,
  onMove,
}: ColumnProps) {
  return (
    <div className="flex flex-col min-w-[280px] max-w-[360px] flex-1">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          {title}
        </h2>
        <span className="text-xs text-gray-400 bg-gray-200 px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {tasks.length === 0 ? (
          <div className="rounded border-2 border-dashed border-gray-200 p-6 text-center text-sm text-gray-400">
            No tasks yet
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleDone={onToggleDone ? () => onToggleDone(task.id) : undefined}
              onEdit={onEdit ? () => onEdit(task.id) : undefined}
              onSave={
                onSave
                  ? (title, description) => onSave(task.id, title, description)
                  : undefined
              }
              onCancelEdit={
                onCancelEdit ? () => onCancelEdit(task.id) : undefined
              }
              onDelete={onDelete ? () => onDelete(task.id) : undefined}
              onMove={
                onMove ? (newStatus) => onMove(task.id, newStatus) : undefined
              }
            />
          ))
        )}
      </div>
    </div>
  );
}
