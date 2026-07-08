import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTasksQuery } from './queries/useTasksQuery';
import { TasksProvider } from './context/TasksContext';
import { Board } from './components/Board';
import { AddTaskForm } from './components/AddTaskForm';

const queryClient = new QueryClient();

function Dashboard() {
  const { data: tasks, isLoading, isError, error } = useTasksQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 text-sm animate-pulse">Loading tasks...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded border border-red-200 text-sm">
          Failed to load tasks: {error?.message ?? 'Unknown error'}
        </div>
      </div>
    );
  }

  return (
    <TasksProvider initialTasks={tasks ?? []}>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <h1 className="text-2xl font-bold p-4">Task Board</h1>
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
