import { useState } from 'react';
import { useCreateTask } from '../queries/useTaskMutations';
import { useAutoFocus } from '../hooks/useAutoFocus';

export function AddTaskForm() {
  const { mutate, isPending, isError, error } = useCreateTask();
  const [title, setTitle] = useState('');
  const [focusTrigger, setFocusTrigger] = useState(0);
  const inputRef = useAutoFocus<HTMLInputElement>(focusTrigger > 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      mutate({ title: title.trim() });
      setTitle('');
      setFocusTrigger((c) => c + 1);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 px-4 pb-4">
      <input
        ref={inputRef}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task title..."
        disabled={isPending}
        className="flex-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 dark:placeholder-gray-500 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={!title.trim() || isPending}
        className="rounded bg-blue-600 dark:bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? 'Adding...' : 'Add'}
      </button>
      {isError && (
        <p className="text-xs text-red-600 dark:text-red-400 self-center">
          {error?.message ?? 'Failed to create task'}
        </p>
      )}
    </form>
  );
}
