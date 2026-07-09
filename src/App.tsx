import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTasksQuery } from './queries/useTasksQuery';
import { TasksProvider } from './context/TasksContext';
import { Board } from './components/Board';
import { AddTaskForm } from './components/AddTaskForm';
import { ThemeToggle } from './components/ThemeToggle';
import { useUIStore } from './store/uiStore';

const queryClient = new QueryClient();

function Dashboard() {
  const { data: tasks, isLoading, isError, error } = useTasksQuery();
  const theme = useUIStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400 text-sm animate-pulse">Loading tasks...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-4 py-3 rounded border border-red-200 dark:border-red-800 text-sm">
          Failed to load tasks: {error?.message ?? 'Unknown error'}
        </div>
      </div>
    );
  }

  return (
    <TasksProvider initialTasks={tasks ?? []}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold">Task Board</h1>
          <ThemeToggle />
        </div>
        <AddTaskForm />
        <Board />
      </div>
    </TasksProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Dashboard />
    </QueryClientProvider>
  );
}

export default App;
