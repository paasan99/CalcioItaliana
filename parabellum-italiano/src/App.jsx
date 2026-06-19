import { useState } from 'react'
import { useAuth } from './hooks/useAuth'
import Login from './pages/Login'
import Home from './pages/Home'
import Stats from './pages/Stats'
import Profile from './pages/Profile'
import BottomNav from './components/BottomNav'

export default function App() {
  const { user, loading } = useAuth()
  const [tab, setTab] = useState('home')

  if (loading) {
    return (
      <div
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#8a8a86',
        }}
      >
        Laster…
      </div>
    )
  }

  if (!user) {
    return <Login />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <main style={{ flex: 1 }}>
        {tab === 'home' && <Home />}
        {tab === 'stats' && <Stats />}
        {tab === 'profile' && <Profile />}
      </main>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  )
}
