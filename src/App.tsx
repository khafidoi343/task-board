import { useTasks } from './hooks/useTasks';
import { Board } from './components/Board';
import { AddTaskForm } from './components/AddTaskForm';

function App() {
  const { tasks, addTask, toggleDone, startEdit, saveTask, cancelEdit, deleteTask, moveTask } =
    useTasks();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <h1 className="text-2xl font-bold p-4">Task Board</h1>
      <AddTaskForm onAdd={addTask} />
      <Board
        tasks={tasks}
        onToggleDone={toggleDone}
        onEdit={startEdit}
        onSave={saveTask}
        onCancelEdit={cancelEdit}
        onDelete={deleteTask}
        onMove={moveTask}
      />
    </div>
  );
}

export default App;
