import { TasksProvider } from './context/TasksContext';
import { Board } from './components/Board';
import { AddTaskForm } from './components/AddTaskForm';

function App() {
  return (
    <TasksProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <h1 className="text-2xl font-bold p-4">Task Board</h1>
        <AddTaskForm />
        <Board />
      </div>
    </TasksProvider>
  );
}

export default App;
