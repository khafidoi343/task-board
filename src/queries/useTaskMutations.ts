import { useMutation } from '@tanstack/react-query';
import { createTask, updateTask, deleteTask } from '../api/fakeTasksApi';
import { useTasksContext } from '../context/tasksContextUtils';
import type { Task } from '../types';

export function useCreateTask() {
  const { dispatch } = useTasksContext();

  return useMutation({
    mutationFn: createTask,
    onSuccess: (task) => {
      dispatch({ type: 'added', payload: task });
    },
  });
}

export function useUpdateTask() {
  const { dispatch } = useTasksContext();

  return useMutation({
    mutationFn: ({
      id,
      changes,
    }: {
      id: string;
      changes: Partial<Pick<Task, 'title' | 'description' | 'status' | 'uiState'>>;
    }) => updateTask(id, changes),
    onMutate: ({ id }) => {
      dispatch({
        type: 'edited',
        payload: { id, changes: { uiState: 'saving' as const } },
      });
    },
    onSuccess: (task) => {
      dispatch({
        type: 'edited',
        payload: {
          id: task.id,
          changes: {
            title: task.title,
            description: task.description,
            status: task.status,
            uiState: 'idle' as const,
          },
        },
      });
    },
    onError: (_error, { id }) => {
      dispatch({
        type: 'edited',
        payload: { id, changes: { uiState: 'idle' as const } },
      });
    },
  });
}

export function useDeleteTask() {
  const { dispatch } = useTasksContext();

  return useMutation({
    mutationFn: (id: string) => deleteTask(id),
    onMutate: (id) => {
      dispatch({
        type: 'edited',
        payload: { id, changes: { uiState: 'saving' as const } },
      });
    },
    onSuccess: (_result, id) => {
      dispatch({ type: 'deleted', payload: { id } });
    },
    onError: (_error, id) => {
      dispatch({
        type: 'edited',
        payload: { id, changes: { uiState: 'idle' as const } },
      });
    },
  });
}
