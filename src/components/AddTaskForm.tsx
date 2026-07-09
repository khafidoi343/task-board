import { useState } from 'react';
import { useTasksContext } from '../context/TasksContext';
import { useAutoFocus } from '../hooks/useAutoFocus';

export function AddTaskForm() {
  const { dispatch } = useTasksContext();
  const [title, setTitle] = useState('');
  const [focusTrigger, setFocusTrigger] = useState(0);
  const inputRef = useAutoFocus<HTMLInputElement>(focusTrigger > 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      dispatch({ type: 'added', payload: { title: title.trim() } });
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
        className="flex-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 dark:placeholder-gray-500"
      />
      <button
        type="submit"
        disabled={!title.trim()}
        className="rounded bg-blue-600 dark:bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Add
      </button>
    </form>
  );
}
