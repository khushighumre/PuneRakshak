import { AlertTriangle } from 'lucide-react'

const systemMetrics = [
  { name: 'Rain Accumulation', value: 82, threshold: 75, unit: '%' },
  { name: 'Drain Capacity Load', value: 78, threshold: 75, unit: '%' },
  { name: 'Road Congestion', value: 91, threshold: 75, unit: '%' },
  { name: 'Hospital Occupancy', value: 67, threshold: 75, unit: '%' }
]

export default function SystemPressurePanel() {
  const criticalCount = systemMetrics.filter(m => m.value > m.threshold).length
  const cascadingRisk = criticalCount >= 3
  const uspsScore = Math.floor(systemMetrics.reduce((acc, m) => acc + m.value, 0) / systemMetrics.length)

  return (
    <div className="bg-gov-card dark:bg-gov-dark-card rounded-lg shadow-sm p-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-base font-semibold text-gov-text dark:text-gov-dark-text">
          Urban System Pressure (USPS)
        </h3>
        <div className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 rounded">
          <span className="text-sm font-bold text-blue-700 dark:text-blue-400">{uspsScore}</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {systemMetrics.map((metric) => (
          <div key={metric.name}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gov-textSecondary dark:text-gray-400">
                {metric.name}
              </span>
              <span className={`font-medium ${
                metric.value > metric.threshold 
                  ? 'text-red-600 dark:text-red-400' 
                  : 'text-gov-text dark:text-gov-dark-text'
              }`}>
                {metric.value}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  metric.value > metric.threshold 
                    ? 'bg-red-500' 
                    : metric.value > 60 
                    ? 'bg-amber-500' 
                    : 'bg-green-500'
                }`}
                style={{ width: `${metric.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {cascadingRisk && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <div className="flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-red-800 dark:text-red-300">
                Cascading Infrastructure Risk Detected
              </p>
              <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                {criticalCount} systems above threshold. Immediate coordination required.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
