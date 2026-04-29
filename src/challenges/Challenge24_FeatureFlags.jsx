import { createContext, useContext } from 'react'

const FeatureFlagsContext = createContext({})

function FeatureFlagsProvider({ flags, children }) {
  return (
    <FeatureFlagsContext.Provider value={flags}>
      {children}
    </FeatureFlagsContext.Provider>
  )
}

function useFeature(flagName) {
  const flags = useContext(FeatureFlagsContext)
  return Boolean(flags?.[flagName])
}

function FeatureList() {
  const chatEnabled = useFeature('chat')
  const betaEnabled = useFeature('beta')

  return (
    <div>
      <div>Chat: {chatEnabled ? 'Enabled' : 'Disabled'}</div>
      <div>Beta: {betaEnabled ? 'Enabled' : 'Disabled'}</div>
    </div>
  )
}

function Challenge24_FeatureFlags() {
  const flags = { chat: true, beta: false, analytics: true }

  return (
    <FeatureFlagsProvider flags={flags}>
      <FeatureList />
    </FeatureFlagsProvider>
  )
}

export default Challenge24_FeatureFlags
