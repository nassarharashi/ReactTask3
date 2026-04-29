import { useEffect, useState } from 'react'

const routes = [
  { path: '/', label: 'Home', element: <p>Home page</p> },
  { path: '/about', label: 'About', element: <p>About page</p> },
  { path: '/contact', label: 'Contact', element: <p>Contact page</p> },
]

function Challenge01_MiniRouter() {
  const [currentPath, setCurrentPath] = useState(
    () => window.location.pathname || '/'
  )

  useEffect(() => {
    const onPop = () => setCurrentPath(window.location.pathname || '/')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (to) => {
    if (to === currentPath) return
    window.history.pushState({}, '', to)
    setCurrentPath(to)
  }

  const Link = ({ to, children }) => (
    <a
      href={to}
      onClick={(event) => {
        event.preventDefault()
        navigate(to)
      }}
    >
      {children}
    </a>
  )

  const Route = ({ path, element }) =>
    currentPath === path ? element : null

  return (
    <div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        {routes.map((route) => (
          <Link key={route.path} to={route.path}>
            {route.label}
          </Link>
        ))}
      </div>
      {routes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
      <div style={{ marginTop: 12, fontSize: 12 }}>
        Current path: {currentPath}
      </div>
    </div>
  )
}

export default Challenge01_MiniRouter
