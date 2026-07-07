export type TaskStatus = 'todo' | 'in-progress' | 'done';

export type ColumnId = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  uiState: 'idle' | 'editing' | 'saving';
}
