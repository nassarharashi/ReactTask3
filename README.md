# Advanced React Challenges (01-25)

This project is a collection of 25 advanced React challenges. Each challenge lives in `src/challenges` and can be opened from the list in the app.

## Run

```bash
npm install
npm run dev
```

Open the app and click a challenge to view it. Selecting a challenge scrolls you to the output area.

## Challenges

01) Mini Router
- Custom router using the History API, with `Route` and `Link` components.

02) Virtualized List
- Renders 10,000 rows efficiently by calculating visible range from `scrollTop`.

03) Advanced Form Hook
- `useForm` hook with values, errors, touched, reset, and async validation.

04) State Machine UI
- Login screen controlled by a single status string and switch logic.

05) useDebounce Hook
- Debounced value with `useEffect` and `setTimeout` plus a small input demo.

06) useEventListener Hook
- Supports `window` or ref targets with cleanup and stale-closure safe handler ref.

07) Prevent Stale Closure Bug
- Interval counter using refs to always read the latest state.

08) Suspense-like Loader Manual
- Resource cache using `Map` with loading/ready/error states and manual promise tracking.

09) Optimistic Updates with Rollback
- Immediate comment insertion with temp id, replace on success, rollback on failure.

10) Toast System with Context + Portal
- Toast provider with auto-dismiss toasts rendered via portal.

11) Undo / Redo Feature
- Text editor using `past`, `present`, `future` arrays with Ctrl+Z / Ctrl+Y.

12) Drag & Drop Board
- Trello-like board with cards moved between columns using native drag events.

13) Code Splitting with Lazy
- `React.lazy` + `Suspense` to load pages only when opened.

14) Error Boundary
- Class component with `getDerivedStateFromError` and `componentDidCatch`, plus reset.

15) Render Props Pattern
- `MouseTracker` provides `{ x, y }` via render props.

16) Headless Dropdown
- Logic-only dropdown with keyboard navigation and selection state.

17) Accessible Modal (A11y)
- Focus trap, ESC to close, and focus restore on close.

18) Intersection Observer Hook
- `useInView(ref)` returns `true/false` when element enters viewport.

19) Infinite Scroll with Cursor Pagination
- Loads more items near bottom with `isFetching` and `hasMore`.

20) Data Layer with Reducer + Middleware
- Simple store with reducer, dispatch, and logger middleware.

21) Complex Memoization Strategy
- Dashboard with filters and heavy computation using `useMemo`, `useCallback`, `React.memo`.

22) Query Cache (Mini React Query)
- `useQuery` hook with cache, stale time, and shared results.

23) WebSocket Chat
- Mock WebSocket chat with connect, reconnect, and message list.

24) Multi-tenant Feature Flags
- `useFeature` hook reading from context-based flags map.

25) Performance Profiling Task
- Demonstrates a slow list, then an optimized version using memoization and virtualization.
