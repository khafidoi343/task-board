import { useTasksContext } from '../context/TasksContext';
import { Column } from './Column';
import type { TaskStatus } from '../types';

const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: 'todo', title: 'To Do' },
  { status: 'in-progress', title: 'In Progress' },
  { status: 'done', title: 'Done' },
];

export function Board() {
  const { tasks } = useTasksContext();

  return (
    <div className="flex gap-6 p-4 overflow-x-auto">
      {COLUMNS.map((col) => (
        <Column
          key={col.status}
          title={col.title}
          tasks={tasks.filter((t) => t.status === col.status)}
        />
      ))}
    </div>
  );
}
