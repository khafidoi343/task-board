import { useState } from 'react';
import type { Task, TaskStatus } from '../types';
import { seedTasks } from '../api/fakeTasksApi';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(seedTasks);

  const addTask = (title: string) => {
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      status: 'todo',
      uiState: 'idle',
    };
    setTasks((prev) => [...prev, task]);
  };

  const toggleDone = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, status: t.status === 'done' ? ('todo' as const) : ('done' as const) }
          : t,
      ),
    );
  };

  const startEdit = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, uiState: 'editing' as const } : t)),
    );
  };

  const saveTask = (taskId: string, title: string, description?: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, title, description, uiState: 'idle' as const } : t,
      ),
    );
  };

  const cancelEdit = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, uiState: 'idle' as const } : t)),
    );
  };

  const deleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  const moveTask = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)),
    );
  };

  return { tasks, addTask, toggleDone, startEdit, saveTask, cancelEdit, deleteTask, moveTask };
}
