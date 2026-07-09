import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { useTasksContext } from '../context/TasksContext';
import { useOutsideClick } from '../hooks/useOutsideClick';
import type { Task, TaskStatus } from '../types';

interface TaskCardProps {
  task: Task;
}

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

function TaskEditForm({ task }: { task: Task }) {
  const { dispatch } = useTasksContext();
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');

  const handleCancel = () => {
    dispatch({
      type: 'edited',
      payload: { id: task.id, changes: { uiState: 'idle' } },
    });
  };

  const editFormRef = useOutsideClick<HTMLDivElement>(handleCancel);

  const handleSave = () => {
    if (editTitle.trim()) {
      dispatch({
        type: 'edited',
        payload: {
          id: task.id,
          changes: {
            title: editTitle.trim(),
            description: editDescription.trim() || undefined,
            uiState: 'idle',
          },
        },
      });
    }
  };

  return (
    <div ref={editFormRef} className="rounded border dark:border-gray-600 p-3 bg-white dark:bg-gray-800 shadow-sm ring-2 ring-blue-300 dark:ring-blue-600">
      <input
        type="text"
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
        className="w-full text-sm font-medium rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-2 py-1 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        placeholder="Task title"
      />
      <textarea
        value={editDescription}
        onChange={(e) => setEditDescription(e.target.value)}
        className="w-full text-xs rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-2 py-1 mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        rows={2}
        placeholder="Description (optional)"
      />
      <div className="flex items-center gap-1">
        <button
          onClick={handleSave}
          disabled={!editTitle.trim()}
          className="text-xs px-2 py-1 rounded bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save
        </button>
        <button
          onClick={handleCancel}
          className="text-xs px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export function TaskCard({ task }: TaskCardProps) {
  const { dispatch } = useTasksContext();
  const isDone = task.status === 'done';
  const isEditing = task.uiState === 'editing';
  const [moveOpen, setMoveOpen] = useState(false);
  const moveRef = useOutsideClick<HTMLDivElement>(() => setMoveOpen(false));

  if (isEditing) {
    return <TaskEditForm key={task.id} task={task} />;
  }

  const nextStatuses: TaskStatus[] = (
    ['todo', 'in-progress', 'done'] as TaskStatus[]
  ).filter((s) => s !== task.status);

  return (
    <div
      className={`rounded border dark:border-gray-700 p-3 bg-white dark:bg-gray-800 shadow-sm ${
        isDone ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3
            className={`text-sm font-medium truncate ${
              isDone ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-gray-100'
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>
        <span
          className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${
            task.status === 'todo'
              ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
              : task.status === 'in-progress'
                ? 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300'
                : 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300'
          }`}
        >
          {STATUS_LABELS[task.status]}
        </span>
      </div>

      <div className="flex items-center gap-1 mt-3 border-t dark:border-gray-700 pt-2">
        <button
          onClick={() =>
            dispatch({
              type: 'edited',
              payload: { id: task.id, changes: { uiState: 'editing' as const } },
            })
          }
          className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
          title="Edit"
        >
          <Pencil size={16} />
        </button>
        <button
          onClick={() => {
            /* State-as-snapshot demo:
             * `task.title` is captured at the moment of click (the render snapshot).
             * Even if the task is removed from state immediately by the reducer,
             * this closure still holds the title from this render cycle. */
            const titleAtClick = task.title;
            setTimeout(() => {
              alert(`Deleted: "${titleAtClick}"`);
            }, 2000);
            dispatch({ type: 'deleted', payload: { id: task.id } });
          }}
          className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400"
          title="Delete"
        >
          <Trash2 size={16} />
        </button>

        <div ref={moveRef} className="relative ml-auto">
          <button
            onClick={() => setMoveOpen((prev) => !prev)}
            className="text-xs px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
          >
            Move ▾
          </button>
          {moveOpen && (
            <div className="absolute left-0 top-full mt-1 z-10 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded shadow-lg py-1 min-w-[120px]">
              {nextStatuses.map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    dispatch({ type: 'moved', payload: { id: task.id, status } });
                    setMoveOpen(false);
                  }}
                  className="block w-full text-left text-xs px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  {STATUS_LABELS[status]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
