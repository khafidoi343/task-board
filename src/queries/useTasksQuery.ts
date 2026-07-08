import { useQuery } from '@tanstack/react-query';
import { fetchTasks } from '../api/fakeTasksApi';

export function useTasksQuery() {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
    staleTime: Infinity,
  });
}
