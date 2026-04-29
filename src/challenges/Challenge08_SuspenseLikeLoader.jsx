import { useEffect, useState } from 'react'

const resourceCache = new Map()

function fetchResource(key) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.2) {
        resolve({ key, value: `Data for ${key}` })
      } else {
        reject(new Error('Network error'))
      }
    }, 700)
  })
}

function getResource(key) {
  if (resourceCache.has(key)) return resourceCache.get(key)
  const resource = {
    status: 'loading',
    data: null,
    error: null,
    promise: null,
  }
  resource.promise = fetchResource(key)
    .then((data) => {
      resource.status = 'ready'
      resource.data = data
      return data
    })
    .catch((error) => {
      resource.status = 'error'
      resource.error = error
      throw error
    })
  resourceCache.set(key, resource)
  return resource
}

function Challenge08_SuspenseLikeLoader() {
  const [key, setKey] = useState('alpha')
  const [version, setVersion] = useState(0)

  useEffect(() => {
    const resource = getResource(key)
    if (resource.status === 'loading') {
      resource.promise.finally(() => setVersion((v) => v + 1))
    }
  }, [key, version])

  const reload = () => {
    resourceCache.delete(key)
    setVersion((v) => v + 1)
  }

  const resource = getResource(key)

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input value={key} onChange={(event) => setKey(event.target.value)} />
        <button onClick={reload}>Reload</button>
      </div>
      {resource.status === 'loading' && <div>Loading...</div>}
      {resource.status === 'error' && (
        <div style={{ color: '#b00020' }}>{resource.error.message}</div>
      )}
      {resource.status === 'ready' && (
        <div>Ready: {resource.data.value}</div>
      )}
      <div style={{ marginTop: 8, fontSize: 12 }}>Cache key: {key}</div>
      <div style={{ fontSize: 12 }}>Render: {version}</div>
    </div>
  )
}

export default Challenge08_SuspenseLikeLoader
