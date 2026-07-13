import { createContext, useContext } from 'react';
import type { Task } from '../types';
import type { TaskStatus } from '../types';

export type TaskAction =
  | { type: 'added'; payload: Task }
  | {
      type: 'edited';
      payload: {
        id: string;
        changes: Partial<Pick<Task, 'title' | 'description' | 'status' | 'uiState'>>;
      };
    }
  | { type: 'moved'; payload: { id: string; status: TaskStatus } }
  | { type: 'deleted'; payload: { id: string } };

interface TasksContextValue {
  tasks: Task[];
  dispatch: React.Dispatch<TaskAction>;
}

export const TasksContext = createContext<TasksContextValue | null>(null);

export function tasksReducer(tasks: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'added':
      return [...tasks, action.payload];
    case 'edited':
      return tasks.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload.changes } : t,
      );
    case 'moved':
      return tasks.map((t) =>
        t.id === action.payload.id ? { ...t, status: action.payload.status } : t,
      );
    case 'deleted':
      return tasks.filter((t) => t.id !== action.payload.id);
  }
}

export function useTasksContext() {
  const ctx = useContext(TasksContext);
  if (!ctx) {
    throw new Error('useTasksContext must be used within TasksProvider');
  }
  return ctx;
}
