import { TrendingUp, TrendingDown } from 'lucide-react'

const priorityWards = [
  { ward: 'Ward 7', hrvc: 89, usps: 94, composite: 92, status: 'critical', trend: 'up' },
  { ward: 'Ward 12', hrvc: 85, usps: 88, composite: 87, status: 'critical', trend: 'up' },
  { ward: 'Ward 3', hrvc: 78, usps: 71, composite: 74, status: 'high', trend: 'down' },
  { ward: 'Ward 15', hrvc: 72, usps: 65, composite: 68, status: 'high', trend: 'up' },
  { ward: 'Ward 9', hrvc: 64, usps: 59, composite: 61, status: 'monitor', trend: 'down' }
]

const statusColors = {
  critical: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  high: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  monitor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
}

export default function WardPriorityPanel() {
  return (
    <div className="bg-gov-card dark:bg-gov-dark-card rounded-lg shadow-sm p-4">
      <h3 className="text-base font-semibold text-gov-text dark:text-gov-dark-text mb-3">
        High Priority Wards <span className="text-xs text-gov-textSecondary dark:text-gray-400 font-normal">(Grid Aggregation)</span>
      </h3>
      
      <div className="space-y-2">
        {priorityWards.map((ward) => (
          <div
            key={ward.ward}
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-gov-text dark:text-gov-dark-text">
                {ward.ward}
              </p>
              <p className="text-xs text-gov-textSecondary dark:text-gray-400">
                Composite: {ward.composite} (HRVC: {ward.hrvc} • USPS: {ward.usps})
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[ward.status]}`}>
                {ward.status.toUpperCase()}
              </span>
              {ward.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-red-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-green-500" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
