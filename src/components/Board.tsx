import { useTasksContext } from '../context/TasksContext';
import { Column } from './Column';
import { useUIStore, type FilterValue } from '../store/uiStore';
import type { TaskStatus } from '../types';

const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: 'todo', title: 'To Do' },
  { status: 'in-progress', title: 'In Progress' },
  { status: 'done', title: 'Done' },
];

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

export function Board() {
  const { tasks } = useTasksContext();
  const activeFilter = useUIStore((s) => s.activeFilter);
  const setActiveFilter = useUIStore((s) => s.setActiveFilter);

  const visibleColumns =
    activeFilter === 'all'
      ? COLUMNS
      : COLUMNS.filter((col) => col.status === activeFilter);

  return (
    <div>
      <div className="flex items-center gap-2 px-4 pb-2">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setActiveFilter(opt.value)}
            className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
              activeFilter === opt.value
                ? 'bg-blue-600 text-white border-blue-600 dark:bg-blue-500 dark:border-blue-500'
                : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="flex gap-6 p-4 overflow-x-auto">
        {visibleColumns.map((col) => (
          <Column
            key={col.status}
            title={col.title}
            tasks={tasks.filter((t) => t.status === col.status)}
          />
        ))}
      </div>
    </div>
  );
}
