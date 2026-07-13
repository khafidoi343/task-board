import type { Task } from '../types';

export const seedTasks: Task[] = [
  {
    id: '1',
    title: 'Set up project structure',
    description: 'Scaffold **Vite** + **React** + **TypeScript** with Tailwind CSS v4. Uses `useReducer` + `Context` for task state.',
    status: 'done',
    uiState: 'idle',
  },
  {
    id: '2',
    title: 'Build fake API layer',
    description: 'In-memory CRUD with:\n- Simulated latency via `setTimeout`\n- 10% random failure rate\n- Async API matching real patterns',
    status: 'in-progress',
    uiState: 'idle',
  },
  {
    id: '3',
    title: 'Build Board component',
    description: 'Kanban board rendering columns of tasks',
    status: 'todo',
    uiState: 'idle',
  },
  {
    id: '4',
    title: 'Add task creation form',
    status: 'todo',
    uiState: 'idle',
  },
  {
    id: '5',
    title: 'Implement drag-and-drop',
    status: 'todo',
    uiState: 'idle',
  },
];

let tasks: Task[] = [...seedTasks];
let nextId = 6;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function maybeFail(): void {
  if (Math.random() < 0.1) {
    throw new Error('Simulated network error');
  }
}

export async function fetchTasks(): Promise<Task[]> {
  await delay(400 + Math.random() * 400);
  maybeFail();
  return tasks.map((t) => ({ ...t }));
}

export async function createTask(input: {
  title: string;
  description?: string;
}): Promise<Task> {
  await delay(200 + Math.random() * 300);
  maybeFail();
  const task: Task = {
    id: String(nextId++),
    title: input.title,
    description: input.description,
    status: 'todo',
    uiState: 'idle',
  };
  tasks = [...tasks, task];
  return { ...task };
}

export async function updateTask(
  id: string,
  changes: Partial<Pick<Task, 'title' | 'description' | 'status' | 'uiState'>>,
): Promise<Task> {
  await delay(200 + Math.random() * 300);
  maybeFail();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error(`Task ${id} not found`);
  }
  const updated = { ...tasks[index], ...changes };
  tasks = tasks.map((t) => (t.id === id ? updated : t));
  return { ...updated };
}

export async function deleteTask(id: string): Promise<void> {
  await delay(200 + Math.random() * 300);
  maybeFail();
  const exists = tasks.find((t) => t.id === id);
  if (!exists) {
    throw new Error(`Task ${id} not found`);
  }
  tasks = tasks.filter((t) => t.id !== id);
}
