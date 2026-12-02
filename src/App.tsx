import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Toast } from './components/Toast'
import { AdminHomePage } from './pages/admin/AdminHomePage'
import { AdminMessagePage } from './pages/admin/AdminMessagePage'
import { AdminProductPage } from './pages/admin/AdminProductPage'
import { AdminRegisterPage } from './pages/admin/AdminRegisterPage'
import { AdminStudentsPage } from './pages/admin/AdminStudentsPage'
import { LevelsPage } from './pages/LevelsPage'
import { LoginPage } from './pages/LoginPage'
import { MessagesPage } from './pages/MessagesPage'
import { PhasesPage } from './pages/PhasesPage'
import { ProfilePage } from './pages/ProfilePage'
import { RankingPage } from './pages/RankingPage'
import { SettingsPage } from './pages/SettingsPage'
import { StudentHomePage } from './pages/StudentHomePage'
import { TrainingPage } from './pages/TrainingPage'
import { routeNames, screenFromHash } from './routes'
import type { Screen } from './types'
import './App.css'

function App() {
  const [screen, setScreen] = useState<Screen>(screenFromHash)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const updateRoute = () => setScreen(screenFromHash())
    if (!window.location.hash) window.location.hash = '/login'
    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const navigate = (next: Screen) => {
    window.location.hash = `/${routeNames[next]}`
    setScreen(next)
  }
  const notify = (message: string) => setToast(message)

  if (screen === 'login') {
    return (
      <>
        <LoginPage onLogin={() => navigate('student')} onAdmin={() => navigate('admin')} />
        {toast && <Toast message={toast} />}
      </>
    )
  }

  const adminScreen = screen.startsWith('admin')

  return (
    <div className="app-shell">
      <Header
        admin={adminScreen}
        title={adminScreen ? 'Administrador' : undefined}
        navigate={navigate}
        onLogout={() => navigate('login')}
      />
      {screen === 'student' && <StudentHomePage navigate={navigate} />}
      {screen === 'ranking' && <RankingPage />}
      {screen === 'messages' && <MessagesPage />}
      {screen === 'settings' && <SettingsPage onSave={() => notify('Preferências atualizadas.')} />}
      {screen === 'profile' && <ProfilePage onSave={() => notify('Dados salvos com sucesso.')} />}
      {screen === 'phases' && <PhasesPage navigate={navigate} />}
      {screen === 'levels' && <LevelsPage navigate={navigate} />}
      {screen === 'training' && <TrainingPage notify={notify} />}
      {screen === 'admin' && <AdminHomePage navigate={navigate} />}
      {screen === 'admin-students' && <AdminStudentsPage notify={notify} />}
      {screen === 'admin-register' && <AdminRegisterPage notify={notify} />}
      {screen === 'admin-message' && <AdminMessagePage notify={notify} />}
      {screen === 'admin-product' && <AdminProductPage notify={notify} />}
      {toast && <Toast message={toast} />}
    </div>
  )
}

export default App
