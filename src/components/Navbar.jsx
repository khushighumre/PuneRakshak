import { Moon, Sun, User, Circle } from 'lucide-react'

export default function Navbar({ darkMode, setDarkMode, activeTab, setActiveTab }) {
  const currentTime = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  })

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'alerts', label: 'Alert Management' },
    { id: 'history', label: 'Incident History' }
  ]

  return (
    <nav className="h-16 bg-gov-card dark:bg-gov-dark-card border-b border-gray-200 dark:border-gray-700 px-6 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gov-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">PR</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gov-text dark:text-gov-dark-text">
              PuneRakshak
            </h1>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400">
              Urban Risk Intelligence System
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-gov-primary text-white'
                  : 'text-gov-textSecondary dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="flex flex-col items-center">
          <p className="text-sm font-medium text-gov-text dark:text-gov-dark-text">
            {currentTime}
          </p>
          <p className="text-xs text-gov-textSecondary dark:text-gray-400">
            Updates every 15 min
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 px-3 py-1.5 bg-green-50 dark:bg-green-900/20 rounded-full">
          <Circle className="w-3 h-3 fill-green-500 text-green-500" />
          <span className="text-xs font-medium text-green-700 dark:text-green-400">
            Operational
          </span>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-gov-textSecondary dark:text-gray-400" />
          ) : (
            <Moon className="w-5 h-5 text-gov-textSecondary" />
          )}
        </button>

        <div className="flex items-center space-x-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <User className="w-4 h-4 text-gov-textSecondary dark:text-gray-400" />
          <div className="text-left">
            <p className="text-xs font-medium text-gov-text dark:text-gov-dark-text">
              PMC Admin
            </p>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400">
              v1.0.0
            </p>
          </div>
        </div>
      </div>
    </nav>
  )
}
