# Task Board — React Fundamentals Showcase

A portfolio project demonstrating hands-on mastery of four React documentation chapters: **Describing the UI**, **Adding Interactivity**, **Managing State**, and **Escape Hatches**. Built as a working Kanban-style task board.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to see the app.

## Architecture

```
src/
  components/       # Board, Column, TaskCard, TaskDetailModal, AddTaskForm, ThemeToggle
  hooks/            # useAutoFocus, useOutsideClick
  store/            # uiStore.ts (Zustand: theme, filter, menu modal state)
  context/          # TasksContext.tsx (provider + docs), tasksContextUtils.ts (reducer, context, hook)
  api/              # fakeTasksApi.ts (mock async CRUD with 10% failure rate)
  queries/          # useTasksQuery.ts, useTaskMutations.ts (TanStack Query)
  types.ts          # Task, TaskStatus, ColumnId
```

**Data flow:**
- **TanStack Query** handles initial fetch + all mutations (create/update/delete)
- **useReducer + Context** receives fetched tasks, manages local state
- **Zustand** handles UI-only state (theme, active filter, open modal)
- **Fake API** simulates network latency (200-800ms) and 10% random failures
- **react-markdown** renders task descriptions with Markdown formatting in `TaskDetailModal`

## Concept Mapping

This table maps each React doc concept to the exact file/line where it's demonstrated. A reviewer can verify each concept in under 10 minutes.

### Describing the UI

| Concept | File:Line | Explanation |
|---------|-----------|-------------|
| Components | `Board.tsx`, `Column.tsx`, `TaskCard.tsx`, `TaskDetailModal.tsx`, `AddTaskForm.tsx`, `ThemeToggle.tsx` | Separate, isolated components communicating via props |
| Props | `Column.tsx:9` | Column receives `title` and `tasks` as props, renders them |
| Conditional rendering | `Column.tsx:22-28` | Empty column shows placeholder when `tasks.length === 0` |
| `.map()` with keys | `Column.tsx:27` | Tasks rendered with `key={task.id}` (never array index) |
| Pure components | All components | No component reads/mutates variables outside props during render |

### Adding Interactivity

| Concept | File:Line | Explanation |
|---------|-----------|-------------|
| Event handlers | `AddTaskForm.tsx:11` | `handleSubmit` called on form submit |
| Local `useState` | `AddTaskForm.tsx:7` | Title input is local state until submit (not lifted prematurely) |
| Immutable object updates | `tasksContextUtils.ts:28-30` | `edited` action uses object spread: `{ ...t, ...changes }` |
| Immutable array updates | `tasksContextUtils.ts:37` | `deleted` action uses `.filter()`, not `.splice()` |
| State as snapshot | `TaskCard.tsx:84-87` | `isEditing`, `isSaving`, `isDone` derived from `task.uiState` at render time — demonstrates reading state at the moment of render (snapshot), not re-reading a mutable variable |

### Managing State

| Concept | File:Line | Explanation |
|---------|-----------|-------------|
| Explicit state modeling | `types.ts:10` | Task `uiState` modeled as `'idle' \| 'editing' \| 'saving'` (not boolean flags) |
| No redundant state | `Column.tsx:17` | Task count computed inline (`tasks.length`), not stored separately |
| `useReducer` | `tasksContextUtils.ts:24-38` | Single reducer with typed actions: `added`, `edited`, `moved`, `deleted` |
| Context | `tasksContextUtils.ts:22,41-46` / `TasksContext.tsx:59-73` | Context created in utils, `TasksProvider` wraps app, `useTasksContext()` exposes `dispatch` without prop drilling |
| `key` prop for reset | `TaskCard.tsx:96` | `TaskEditForm` uses `key={task.id}` to force remount when switching tasks |

### Escape Hatches

| Concept | File:Line | Explanation |
|---------|-----------|-------------|
| `useRef` for DOM | `hooks/useAutoFocus.ts:4` | Ref attached to input, focused via `ref.current?.focus()` |
| `useEffect` manual fetch | `context/TasksContext.tsx:5-34` | Comment block shows manual `useEffect` + `useState` with `loading`/`error`/`data` (the "before" example) |
| TanStack Query refactor | `queries/useTasksQuery.ts:4-9`, `queries/useTaskMutations.ts` | Replaces manual fetch with `useQuery` + `useMutation` (the "after" example) |
| Custom hooks with cleanup | `hooks/useAutoFocus.ts:6-12`, `hooks/useOutsideClick.ts:6-13` | Both hooks use `useEffect` with cleanup (`clearTimeout`, `removeEventListener`) |
| `useEffect` keydown listener | `TaskDetailModal.tsx:36-42` | Escape key handler with `addEventListener`/`removeEventListener` cleanup |
| "You might not need an effect" | `context/TasksContext.tsx:36-56` | Comment block shows BAD (deriving state via `useEffect`) vs GOOD (computing at render) |

## Tech Stack

- **Vite** — Fast build tool and dev server
- **React 19** — UI library
- **TypeScript** — Type safety
- **Tailwind CSS** — Utility-first styling
- **Zustand** — Lightweight state management for UI-only state
- **TanStack Query** — Server state management (fetch + mutations)
- **react-markdown** — Renders task descriptions with Markdown formatting
- **Lucide React** — Icon library

## State Ownership

| State Type | Owner | Rationale |
|------------|-------|-----------|
| Task CRUD data | `useReducer` + `Context` | Domain data that needs to be shared across components |
| UI state (theme, filter, menu) | Zustand | Global UI state that isn't domain data |
| Server state (fetch, loading, error) | TanStack Query | Async data with caching, refetching, and mutation handling |
| Form inputs | Local `useState` | Ephemeral state that doesn't need to be shared |

## License

MIT
