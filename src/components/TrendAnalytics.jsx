import { TrendingUp, Droplets, Activity } from 'lucide-react'

export default function TrendAnalytics() {
  return (
    <div className="h-20 bg-gov-card dark:bg-gov-dark-card border-t border-gray-200 dark:border-gray-700 px-6 py-3">
      <div className="grid grid-cols-4 gap-6 h-full">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
            <Activity className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400">
              HRVC Risk (24h)
            </p>
            <p className="text-sm font-semibold text-gov-text dark:text-gov-dark-text">
              78.4 ↑
            </p>
          </div>
          <div className="flex-1 h-8 flex items-end space-x-1">
            {[50, 52, 48, 55, 60, 58, 62, 65, 70, 75].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-purple-200 dark:bg-purple-700 rounded-t"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400">
              USPS Index (24h)
            </p>
            <p className="text-sm font-semibold text-gov-text dark:text-gov-dark-text">
              82 ↑
            </p>
          </div>
          <div className="flex-1 h-8 flex items-end space-x-1">
            {[40, 45, 42, 50, 55, 52, 58, 62, 60, 65].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-blue-200 dark:bg-blue-700 rounded-t"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
            <Activity className="w-5 h-5 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400">
              Composite Risk
            </p>
            <p className="text-sm font-semibold text-gov-text dark:text-gov-dark-text">
              80.1 ↑
            </p>
          </div>
          <div className="flex-1 h-8 flex items-end space-x-1">
            {[45, 48, 50, 55, 58, 60, 65, 68, 72, 75].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-red-200 dark:bg-red-700 rounded-t"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
            <Droplets className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div>
            <p className="text-xs text-gov-textSecondary dark:text-gray-400">
              Rainfall (mm/h)
            </p>
            <p className="text-sm font-semibold text-gov-text dark:text-gov-dark-text">
              45.2 mm
            </p>
          </div>
          <div className="flex-1 h-8 flex items-end space-x-1">
            {[30, 35, 45, 50, 60, 55, 65, 70, 68, 72].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-cyan-200 dark:bg-cyan-700 rounded-t"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
