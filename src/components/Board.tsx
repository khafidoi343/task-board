import type { Task, TaskStatus } from '../types';
import { Column } from './Column';

interface BoardProps {
  tasks: Task[];
  onToggleDone?: (taskId: string) => void;
  onEdit?: (taskId: string) => void;
  onSave?: (taskId: string, title: string, description?: string) => void;
  onCancelEdit?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
  onMove?: (taskId: string, newStatus: TaskStatus) => void;
}

const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: 'todo', title: 'To Do' },
  { status: 'in-progress', title: 'In Progress' },
  { status: 'done', title: 'Done' },
];

export function Board({
  tasks,
  onToggleDone,
  onEdit,
  onSave,
  onCancelEdit,
  onDelete,
  onMove,
}: BoardProps) {
  return (
    <div className="flex gap-6 p-4 overflow-x-auto">
      {COLUMNS.map((col) => (
        <Column
          key={col.status}
          title={col.title}
          status={col.status}
          tasks={tasks.filter((t) => t.status === col.status)}
          onToggleDone={onToggleDone}
          onEdit={onEdit}
          onSave={onSave}
          onCancelEdit={onCancelEdit}
          onDelete={onDelete}
          onMove={onMove}
        />
      ))}
    </div>
  );
}
