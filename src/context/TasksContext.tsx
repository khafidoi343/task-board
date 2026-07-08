import { createContext, useContext, useReducer } from 'react';
import type { Task, TaskStatus } from '../types';
import { seedTasks } from '../api/fakeTasksApi';

export type TaskAction =
  | { type: 'added'; payload: { title: string; description?: string } }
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

const TasksContext = createContext<TasksContextValue | null>(null);

function tasksReducer(tasks: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'added':
      return [
        ...tasks,
        {
          id: crypto.randomUUID(),
          title: action.payload.title,
          description: action.payload.description,
          status: 'todo' as const,
          uiState: 'idle' as const,
        },
      ];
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

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, dispatch] = useReducer(tasksReducer, seedTasks);

  return (
    <TasksContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasksContext() {
  const ctx = useContext(TasksContext);
  if (!ctx) {
    throw new Error('useTasksContext must be used within TasksProvider');
  }
  return ctx;
}
