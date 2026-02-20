import { CheckCircle, Clock } from 'lucide-react'

const recommendations = [
  {
    id: 1,
    action: 'Deploy pumps to Grid Zone B-7',
    priority: 'critical',
    timestamp: '5 min ago',
    acknowledged: false,
    reason: 'USPS: 94, Drain capacity critical'
  },
  {
    id: 2,
    action: 'Pre-position ambulance in Ward 7',
    priority: 'high',
    timestamp: '12 min ago',
    acknowledged: false,
    reason: 'HRVC: 89, High vulnerability population'
  },
  {
    id: 3,
    action: 'Send alert to 12,540 residents',
    priority: 'high',
    timestamp: '18 min ago',
    acknowledged: true,
    reason: 'Composite risk > 85 in 3 zones'
  },
  {
    id: 4,
    action: 'Activate backup drainage system',
    priority: 'monitor',
    timestamp: '25 min ago',
    acknowledged: false,
    reason: 'Rain accumulation trending up'
  }
]

const priorityColors = {
  critical: 'border-red-500 bg-red-50 dark:bg-red-900/10',
  high: 'border-orange-500 bg-orange-50 dark:bg-orange-900/10',
  monitor: 'border-amber-500 bg-amber-50 dark:bg-amber-900/10'
}

export default function RecommendationPanel() {
  return (
    <div className="bg-gov-card dark:bg-gov-dark-card rounded-lg shadow-sm p-4">
      <h3 className="text-base font-semibold text-gov-text dark:text-gov-dark-text mb-3">
        Decision Engine Output
      </h3>
      
      <div className="space-y-2">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className={`p-3 border-l-4 rounded ${priorityColors[rec.priority]} ${
              rec.acknowledged ? 'opacity-50' : ''
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gov-text dark:text-gov-dark-text">
                  {rec.action}
                </p>
                <p className="text-xs text-gov-textSecondary dark:text-gray-400 mt-0.5">
                  {rec.reason}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <Clock className="w-3 h-3 text-gov-textSecondary dark:text-gray-400" />
                  <span className="text-xs text-gov-textSecondary dark:text-gray-400">
                    {rec.timestamp}
                  </span>
                </div>
              </div>
              
              {!rec.acknowledged && (
                <button className="ml-2 px-3 py-1 bg-gov-primary hover:bg-blue-800 text-white text-xs rounded transition-colors">
                  Acknowledge
                </button>
              )}
              
              {rec.acknowledged && (
                <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
