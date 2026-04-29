import { lazy, Suspense, useState } from 'react'

function DashboardView() {
  return <div>Dashboard loaded.</div>
}

function ReportsView() {
  return <div>Reports loaded.</div>
}

const createLazy = (Component, delay = 300) =>
  lazy(
    () =>
      new Promise((resolve) =>
        setTimeout(() => resolve({ default: Component }), delay)
      )
  )

const Dashboard = createLazy(DashboardView, 300)
const Reports = createLazy(ReportsView, 500)

function Challenge13_CodeSplitting() {
  const [page, setPage] = useState('dashboard')

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <button onClick={() => setPage('reports')}>Reports</button>
      </div>
      <Suspense fallback={<div>Loading page...</div>}>
        {page === 'dashboard' ? <Dashboard /> : <Reports />}
      </Suspense>
    </div>
  )
}

export default Challenge13_CodeSplitting
