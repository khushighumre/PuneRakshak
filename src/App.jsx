import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import AlertManagement from './pages/AlertManagement'
import IncidentHistory from './pages/IncidentHistory'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen bg-gov-bg dark:bg-gov-dark-bg transition-colors">
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'alerts' && <AlertManagement />}
      {activeTab === 'history' && <IncidentHistory />}
    </div>
  )
}

export default App
