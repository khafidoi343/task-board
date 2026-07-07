import { Board } from './components/Board';
import { AddTaskForm } from './components/AddTaskForm';
import { seedTasks } from './api/fakeTasksApi';

function App() {
  const handleAdd = (title: string) => {
    console.log('Add task:', title);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <h1 className="text-2xl font-bold p-4">Task Board</h1>
      <AddTaskForm onAdd={handleAdd} />
      <Board tasks={seedTasks} />
    </div>
  );
}

export default App;
