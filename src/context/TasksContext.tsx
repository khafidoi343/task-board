import { useReducer } from 'react';
import type { Task } from '../types';
import { TasksContext, tasksReducer } from './tasksContextUtils';

/*
 * ─── MANUAL useEffect FETCH ("BEFORE" EXAMPLE) ───────────────────────────
 *
 * Before refactoring to TanStack Query, tasks were loaded via a manual
 * useEffect + useState approach. This required tracking three separate
 * state variables by hand:
 *
 *   const [tasks, setTasks] = useState<Task[]>([]);
 *   const [loading, setLoading] = useState(true);
 *   const [error, setError] = useState<Error | null>(null);
 *
 *   useEffect(() => {
 *     let cancelled = false;
 *     setLoading(true);
 *     setError(null);
 *     fetchTasks()
 *       .then((data) => {
 *         if (!cancelled) { setTasks(data); setLoading(false); }
 *       })
 *       .catch((err) => {
 *         if (!cancelled) { setError(err); setLoading(false); }
 *       });
 *     return () => { cancelled = true; };
 *   }, []);
 *
 * TanStack Query collapsed loading, error, and data into a single useQuery
 * call — see src/queries/useTasksQuery.ts and the Dashboard component in
 * App.tsx for the refactored version. The three manual state variables were
 * replaced by useQuery's isLoading, isError, and data.
 *
 *
 * ─── "YOU MIGHT NOT NEED AN EFFECT" ANTI-PATTERN ────────────────────────
 *
 * BAD — deriving state via useEffect (unnecessary, creates redundant state):
 *
 *   const [tasksByColumn, setTasksByColumn] = useState<Record<string, Task[]>>({});
 *   useEffect(() => {
 *     setTasksByColumn({
 *       todo:      tasks.filter(t => t.status === 'todo'),
 *       'in-progress': tasks.filter(t => t.status === 'in-progress'),
 *       done:      tasks.filter(t => t.status === 'done'),
 *     });
 *   }, [tasks]);
 *
 * GOOD — compute at render (no extra state, always in sync, no effect):
 *
 *   const todoTasks = tasks.filter(t => t.status === 'todo');
 *   const inProgressTasks = tasks.filter(t => t.status === 'in-progress');
 *   const doneTasks = tasks.filter(t => t.status === 'done');
 *
 * The Board component already does this correctly — see Board.tsx:19 where
 * tasks are filtered inline inside the map callback.
 */

export function TasksProvider({
  children,
  initialTasks = [],
}: {
  children: React.ReactNode;
  initialTasks?: Task[];
}) {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  return (
    <TasksContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TasksContext.Provider>
  );
}
