import { CheckCircle, Clock, AlertCircle } from 'lucide-react'

const alerts = [
  {
    id: 'ALT-2024-001',
    ward: 'Ward 7',
    type: 'Flood Warning',
    sentTo: 'Disaster Response Team, PMC',
    time: '11:45 AM, Today',
    status: 'acknowledged'
  },
  {
    id: 'ALT-2024-002',
    ward: 'Ward 12',
    type: 'Monitoring Alert',
    sentTo: 'Health Department, PMC',
    time: '11:30 AM, Today',
    status: 'acknowledged'
  },
  {
    id: 'ALT-2024-003',
    ward: 'Ward 3',
    type: 'Resource Deployment',
    sentTo: 'Field Operations',
    time: '11:15 AM, Today',
    status: 'pending'
  },
  {
    id: 'ALT-2024-004',
    ward: 'Ward 15',
    type: 'Evacuation Advisory',
    sentTo: 'Police, Disaster Response',
    time: '10:50 AM, Today',
    status: 'escalated'
  },
  {
    id: 'ALT-2024-005',
    ward: 'Ward 9',
    type: 'Monitoring Alert',
    sentTo: 'PMC Admin',
    time: '10:30 AM, Today',
    status: 'acknowledged'
  }
]

const statusConfig = {
  acknowledged: { icon: CheckCircle, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30', label: 'Acknowledged' },
  pending: { icon: Clock, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30', label: 'Pending' },
  escalated: { icon: AlertCircle, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30', label: 'Escalated' }
}

export default function AlertManagement() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gov-text dark:text-gov-dark-text">
          Alert Management
        </h2>
        <p className="text-sm text-gov-textSecondary dark:text-gray-400 mt-1">
          Track and manage all outgoing alerts with accountability
        </p>
      </div>

      <div className="bg-gov-card dark:bg-gov-dark-card rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gov-text dark:text-gov-dark-text uppercase">Alert ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gov-text dark:text-gov-dark-text uppercase">Ward</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gov-text dark:text-gov-dark-text uppercase">Alert Type</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gov-text dark:text-gov-dark-text uppercase">Sent To</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gov-text dark:text-gov-dark-text uppercase">Time</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gov-text dark:text-gov-dark-text uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {alerts.map((alert) => {
              const StatusIcon = statusConfig[alert.status].icon
              return (
                <tr key={alert.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gov-text dark:text-gov-dark-text">
                    {alert.id}
                  </td>
                  <td className="px-4 py-3 text-sm text-gov-textSecondary dark:text-gray-400">
                    {alert.ward}
                  </td>
                  <td className="px-4 py-3 text-sm text-gov-textSecondary dark:text-gray-400">
                    {alert.type}
                  </td>
                  <td className="px-4 py-3 text-sm text-gov-textSecondary dark:text-gray-400">
                    {alert.sentTo}
                  </td>
                  <td className="px-4 py-3 text-sm text-gov-textSecondary dark:text-gray-400">
                    {alert.time}
                  </td>
                  <td className="px-4 py-3">
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded ${statusConfig[alert.status].bg}`}>
                      <StatusIcon className={`w-3 h-3 ${statusConfig[alert.status].color}`} />
                      <span className={`text-xs font-medium ${statusConfig[alert.status].color}`}>
                        {statusConfig[alert.status].label}
                      </span>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
