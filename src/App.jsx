import { useRef, useState } from 'react'
import Challenge01_MiniRouter from './challenges/Challenge01_MiniRouter'
import Challenge02_VirtualizedList from './challenges/Challenge02_VirtualizedList'
import Challenge03_AdvancedFormHook from './challenges/Challenge03_AdvancedFormHook'
import Challenge04_StateMachineUI from './challenges/Challenge04_StateMachineUI'
import Challenge05_useDebounce from './challenges/Challenge05_useDebounce'
import Challenge06_useEventListener from './challenges/Challenge06_useEventListener'
import Challenge07_PreventStaleClosure from './challenges/Challenge07_PreventStaleClosure'
import Challenge08_SuspenseLikeLoader from './challenges/Challenge08_SuspenseLikeLoader'
import Challenge09_OptimisticUpdates from './challenges/Challenge09_OptimisticUpdates'
import Challenge10_ToastSystem from './challenges/Challenge10_ToastSystem'
import Challenge11_UndoRedo from './challenges/Challenge11_UndoRedo'
import Challenge12_DragDropBoard from './challenges/Challenge12_DragDropBoard'
import Challenge13_CodeSplitting from './challenges/Challenge13_CodeSplitting'
import Challenge14_ErrorBoundary from './challenges/Challenge14_ErrorBoundary'
import Challenge15_RenderProps from './challenges/Challenge15_RenderProps'
import Challenge16_HeadlessDropdown from './challenges/Challenge16_HeadlessDropdown'
import Challenge17_AccessibleModal from './challenges/Challenge17_AccessibleModal'
import Challenge18_useInView from './challenges/Challenge18_useInView'
import Challenge19_InfiniteScroll from './challenges/Challenge19_InfiniteScroll'
import Challenge20_DataLayer from './challenges/Challenge20_DataLayer'
import Challenge21_ComplexMemoization from './challenges/Challenge21_ComplexMemoization'
import Challenge22_QueryCache from './challenges/Challenge22_QueryCache'
import Challenge23_WebSocketChat from './challenges/Challenge23_WebSocketChat'
import Challenge24_FeatureFlags from './challenges/Challenge24_FeatureFlags'
import Challenge25_PerformanceProfiling from './challenges/Challenge25_PerformanceProfiling'
import './App.css'

const challenges = [
  { id: 1, title: '01 Mini Router', Component: Challenge01_MiniRouter },
  { id: 2, title: '02 Virtualized List', Component: Challenge02_VirtualizedList },
  { id: 3, title: '03 Advanced Form Hook', Component: Challenge03_AdvancedFormHook },
  { id: 4, title: '04 State Machine UI', Component: Challenge04_StateMachineUI },
  { id: 5, title: '05 useDebounce', Component: Challenge05_useDebounce },
  { id: 6, title: '06 useEventListener', Component: Challenge06_useEventListener },
  { id: 7, title: '07 Prevent Stale Closure', Component: Challenge07_PreventStaleClosure },
  { id: 8, title: '08 Suspense-like Loader', Component: Challenge08_SuspenseLikeLoader },
  { id: 9, title: '09 Optimistic Updates', Component: Challenge09_OptimisticUpdates },
  { id: 10, title: '10 Toast System', Component: Challenge10_ToastSystem },
  { id: 11, title: '11 Undo / Redo', Component: Challenge11_UndoRedo },
  { id: 12, title: '12 Drag & Drop Board', Component: Challenge12_DragDropBoard },
  { id: 13, title: '13 Code Splitting', Component: Challenge13_CodeSplitting },
  { id: 14, title: '14 Error Boundary', Component: Challenge14_ErrorBoundary },
  { id: 15, title: '15 Render Props', Component: Challenge15_RenderProps },
  { id: 16, title: '16 Headless Dropdown', Component: Challenge16_HeadlessDropdown },
  { id: 17, title: '17 Accessible Modal', Component: Challenge17_AccessibleModal },
  { id: 18, title: '18 useInView', Component: Challenge18_useInView },
  { id: 19, title: '19 Infinite Scroll', Component: Challenge19_InfiniteScroll },
  { id: 20, title: '20 Data Layer', Component: Challenge20_DataLayer },
  { id: 21, title: '21 Complex Memoization', Component: Challenge21_ComplexMemoization },
  { id: 22, title: '22 Query Cache', Component: Challenge22_QueryCache },
  { id: 23, title: '23 WebSocket Chat', Component: Challenge23_WebSocketChat },
  { id: 24, title: '24 Feature Flags', Component: Challenge24_FeatureFlags },
  { id: 25, title: '25 Performance Profiling', Component: Challenge25_PerformanceProfiling },
]

function App() {
  const [activeId, setActiveId] = useState(challenges[0].id)
  const active = challenges.find((challenge) => challenge.id === activeId)
  const ActiveComponent = active?.Component
  const outputRef = useRef(null)

  const handleSelect = (id) => {
    setActiveId(id)
    requestAnimationFrame(() => {
      outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Advanced React Challenges</h1>
        <div className="challenge-list">
          {challenges.map((challenge) => (
            <button
              key={challenge.id}
              className={
                activeId === challenge.id ? 'challenge active' : 'challenge'
              }
              onClick={() => handleSelect(challenge.id)}
            >
              {challenge.title}
            </button>
          ))}
        </div>
      </aside>
      <main className="content">
        <h2 ref={outputRef}>{active?.title}</h2>
        <div className="panel">{ActiveComponent && <ActiveComponent />}</div>
      </main>
    </div>
  )
}

export default App
