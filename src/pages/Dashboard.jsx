import { useState } from 'react'
import RiskMap from '../components/RiskMap'
import WardPriorityPanel from '../components/WardPriorityPanel'
import SystemPressurePanel from '../components/SystemPressurePanel'
import RecommendationPanel from '../components/RecommendationPanel'
import AlertBanner from '../components/AlertBanner'
import { AlertTriangle } from 'lucide-react'

export default function Dashboard() {
  const [selectedCell, setSelectedCell] = useState(null)
  const [showAlert, setShowAlert] = useState(true)

  return (
    <>
      {showAlert && <AlertBanner onClose={() => setShowAlert(false)} />}
      
      <div className="flex h-[calc(100vh-64px-200px)]">
        <div className="w-[70%] p-4">
          <RiskMap onCellClick={setSelectedCell} />
        </div>
        
        <div className="w-[30%] p-4 space-y-4 overflow-y-auto">
          <WardPriorityPanel />
          <SystemPressurePanel />
          <RecommendationPanel />
        </div>
      </div>

      <div className="px-4 pb-4 pt-6 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg shadow-sm p-6 border-l-4 border-blue-500">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold text-gov-text dark:text-gov-dark-text">
                Current Risk Summary
              </h3>
              <div className="px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full">
                LIVE
              </div>
            </div>
            <p className="text-sm text-gov-text dark:text-gray-300 leading-relaxed">
              Heavy rainfall recorded in eastern Pune over the past 2 hours. Drain capacity in Sangamwadi ward has reached <span className="font-bold text-red-600 dark:text-red-400">82% utilization</span>. 
              Urban System Pressure Score (USPS) is at <span className="font-bold text-orange-600 dark:text-orange-400">82</span>, indicating high infrastructure saturation. Risk of localized flooding is high in <span className="font-semibold">Ward 7 and Ward 12</span>. 
              Authorities are advised to monitor critical grids and consider pre-positioning resources.
            </p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 rounded-lg shadow-sm p-6 border-l-4 border-amber-500">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-base font-bold text-amber-900 dark:text-amber-300 mb-2">
                  Historical Pattern Alert
                </h3>
                <p className="text-sm text-amber-800 dark:text-amber-300 leading-relaxed">
                  Similar rainfall intensity on <span className="font-semibold">12 July 2023</span> led to waterlogging in Shivajinagar within <span className="font-bold">3 hours</span>.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gov-card dark:bg-gov-dark-card rounded-lg shadow-sm p-4 border-t-4 border-red-500">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gov-textSecondary dark:text-gray-400 uppercase">Critical Zones</span>
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold text-red-600 dark:text-red-400">2</span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gov-text dark:text-gov-dark-text">Ward 7, 12</p>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400 mt-1">Immediate action required</p>
          </div>

          <div className="bg-gov-card dark:bg-gov-dark-card rounded-lg shadow-sm p-4 border-t-4 border-blue-500">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gov-textSecondary dark:text-gray-400 uppercase">USPS Index</span>
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold text-blue-600 dark:text-blue-400">82</span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gov-text dark:text-gov-dark-text">High Pressure</p>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400 mt-1">3 systems above threshold</p>
          </div>

          <div className="bg-gov-card dark:bg-gov-dark-card rounded-lg shadow-sm p-4 border-t-4 border-green-500">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gov-textSecondary dark:text-gray-400 uppercase">Resources Ready</span>
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold text-green-600 dark:text-green-400">8</span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gov-text dark:text-gov-dark-text">Deployed</p>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400 mt-1">Pumps, ambulances active</p>
          </div>

          <div className="bg-gov-card dark:bg-gov-dark-card rounded-lg shadow-sm p-4 border-t-4 border-purple-500">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gov-textSecondary dark:text-gray-400 uppercase">Alerts Sent</span>
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold text-purple-600 dark:text-purple-400">5</span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gov-text dark:text-gov-dark-text">Active</p>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400 mt-1">12,540 residents notified</p>
          </div>
        </div>
      </div>
    </>
  )
}
