import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Pencil, Trash2 } from 'lucide-react';
import { useTasksContext } from '../context/tasksContextUtils';
import { useOutsideClick } from '../hooks/useOutsideClick';
import { useUIStore } from '../store/uiStore';
import { useUpdateTask, useDeleteTask } from '../queries/useTaskMutations';
import type { Task, TaskStatus } from '../types';

interface TaskCardProps {
  task: Task;
}

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

function TaskEditForm({
  task,
  onSave,
}: {
  task: Task;
  onSave: (changes: { title: string; description?: string }) => void;
}) {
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
      onSave({
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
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
  const setOpenMenuId = useUIStore((s) => s.setOpenMenuId);
  const isDone = task.status === 'done';
  const isEditing = task.uiState === 'editing';
  const isSaving = task.uiState === 'saving';
  const [moveOpen, setMoveOpen] = useState(false);
  const moveRef = useOutsideClick<HTMLDivElement>(() => setMoveOpen(false));

  const updateMutation = useUpdateTask();
  const deleteMutation = useDeleteTask();

  if (isEditing) {
    return (
      <TaskEditForm
        key={task.id}
        task={task}
        onSave={(changes) => updateMutation.mutate({ id: task.id, changes })}
      />
    );
  }

  const nextStatuses: TaskStatus[] = (
    ['todo', 'in-progress', 'done'] as TaskStatus[]
  ).filter((s) => s !== task.status);

  return (
    <div
      onClick={() => setOpenMenuId(task.id)}
      className={`rounded border dark:border-gray-700 p-3 bg-white dark:bg-gray-800 shadow-sm cursor-pointer hover:shadow-md transition-shadow ${
        isDone ? 'opacity-60' : ''
      } ${isSaving ? 'animate-pulse' : ''}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-gray-400 dark:text-gray-500 shrink-0">
              #{task.id}
            </span>
            <h3
              className={`text-sm font-medium truncate ${
                isDone ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-gray-100'
              }`}
            >
              {task.title}
            </h3>
          </div>
          {/* {task.description && (
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 prose prose-sm dark:prose-invert">
              <ReactMarkdown>{task.description}</ReactMarkdown>
            </div>
          )} */}
          {isSaving && (
            <p className="text-xs text-blue-500 dark:text-blue-400 mt-1">Saving...</p>
          )}
          {deleteMutation.isError && deleteMutation.variables === task.id && (
            <p className="text-xs text-red-500 dark:text-red-400 mt-1">
              Delete failed: {deleteMutation.error?.message ?? 'Unknown error'}
            </p>
          )}
          {updateMutation.isError && updateMutation.variables?.id === task.id && (
            <p className="text-xs text-red-500 dark:text-red-400 mt-1">
              Update failed: {updateMutation.error?.message ?? 'Unknown error'}
            </p>
          )}
        </div>
        <div ref={moveRef} className="relative ml-auto">
          <button
            onClick={(e) => { e.stopPropagation(); setMoveOpen((prev) => !prev); }}
            disabled={isSaving}
            className={`text-xs px-2 py-1 rounded ${
            task.status === 'todo'
              ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800'
              : task.status === 'in-progress'
                ? 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 hover:bg-yellow-200 dark:hover:bg-yellow-800'
                : 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800'
          } text-gray-500 dark:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {STATUS_LABELS[task.status]} ▾
          </button>
          {moveOpen && (
            <div className="absolute left-0 top-full mt-1 z-10 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded shadow-lg py-1 min-w-[120px]">
              {nextStatuses.map((status) => (
                <button
                  key={status}
                  onClick={(e) => {
                    e.stopPropagation();
                    updateMutation.mutate({ id: task.id, changes: { status } });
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
