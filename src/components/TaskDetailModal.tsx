import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { X, Pencil, Trash2 } from 'lucide-react';
import { useOutsideClick } from '../hooks/useOutsideClick';
import { useUpdateTask, useDeleteTask } from '../queries/useTaskMutations';
import type { Task, TaskStatus } from '../types';

interface TaskDetailModalProps {
  task: Task;
  onClose: () => void;
}

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

const STATUS_COLORS: Record<TaskStatus, string> = {
  todo: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  'in-progress': 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300',
  done: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
};

export function TaskDetailModal({ task, onClose }: TaskDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description ?? '');
  const [moveOpen, setMoveOpen] = useState(false);

  const contentRef = useOutsideClick<HTMLDivElement>(onClose);

  const updateMutation = useUpdateTask();
  const deleteMutation = useDeleteTask();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSave = () => {
    if (editTitle.trim()) {
      updateMutation.mutate({
        id: task.id,
        changes: {
          title: editTitle.trim(),
          description: editDescription.trim() || undefined,
        },
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description ?? '');
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteMutation.mutate(task.id, {
      onSuccess: () => onClose(),
    });
  };

  const isSaving = updateMutation.isPending || deleteMutation.isPending;

  const nextStatuses: TaskStatus[] = (
    ['todo', 'in-progress', 'done'] as TaskStatus[]
  ).filter((s) => s !== task.status);

  return (
    <div key={task.id} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        ref={contentRef}
        className="w-full max-w-lg max-h-[calc(100vh-2rem)] overflow-y-auto rounded-lg bg-white dark:bg-gray-800 shadow-xl"
      >
        <div className="flex items-center justify-between border-b dark:border-gray-700 px-5 py-4">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            {isEditing ? 'Edit Task' : 'Task Details'}
          </h2>
          <button
            onClick={onClose}
            className="rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
          >
            <X size={18} />
          </button>
        </div>

        {isEditing ? (
          <div className="px-5 py-4 space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                Title
              </label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Task title"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                Description
              </label>
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
                placeholder="Description (optional)"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                disabled={!editTitle.trim() || isSaving}
                className="rounded bg-blue-600 dark:bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? 'Saving...' : 'Save'}
              </button>
              <button
                onClick={handleCancel}
                disabled={isSaving}
                className="rounded px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="px-5 py-4 space-y-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              {task.title}
              <p className="text-xs font-mono text-gray-400 dark:text-gray-500">
                #{task.id}
              </p>
            </h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  onClick={() => setMoveOpen((prev) => !prev)}
                  disabled={isSaving}
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[task.status]} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {STATUS_LABELS[task.status]} ▾
                </button>
                {moveOpen && (
                  <div className="absolute left-0 top-full mt-1 z-20 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded shadow-lg py-1 min-w-[120px]">
                    {nextStatuses.map((status) => (
                      <button
                        key={status}
                        onClick={() => {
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
              {isSaving && (
                <span className="text-xs text-blue-500 dark:text-blue-400">Saving...</span>
              )}
            </div>

            {task.description ? (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown>{task.description}</ReactMarkdown>
              </div>
            ) : (
              <p className="text-sm text-gray-400 dark:text-gray-500 italic">
                No description
              </p>
            )}

            {updateMutation.isError && (
              <p className="text-xs text-red-500 dark:text-red-400">
                Update failed: {updateMutation.error?.message ?? 'Unknown error'}
              </p>
            )}
            {deleteMutation.isError && (
              <p className="text-xs text-red-500 dark:text-red-400">
                Delete failed: {deleteMutation.error?.message ?? 'Unknown error'}
              </p>
            )}

            <div className="flex items-center gap-2 border-t dark:border-gray-700 pt-3">
              <button
                onClick={() => {
                  setEditTitle(task.title);
                  setEditDescription(task.description ?? '');
                  setIsEditing(true);
                }}
                disabled={isSaving}
                className="flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Pencil size={14} />
                Edit
              </button>

              <button
                onClick={handleDelete}
                disabled={isSaving}
                className="flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
