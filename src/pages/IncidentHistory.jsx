import { useState } from 'react'
import { Calendar, MapPin, AlertTriangle, Clock, X } from 'lucide-react'

const incidents = [
  {
    id: 1,
    ward: 'Shivajinagar',
    date: '12 July 2023',
    type: 'Urban Flooding',
    severity: 'critical',
    responseTime: '2.5 hours',
    rainfall: '85mm in 3 hours',
    hrvcScore: 87,
    uspsScore: 92,
    alertsIssued: 3,
    resourcesDeployed: 'Pumps (4), Ambulances (2)',
    resolution: 'Water drained within 4 hours. No casualties.',
    impact: '450 residents affected, 12 vehicles damaged'
  },
  {
    id: 2,
    ward: 'Sangamwadi',
    date: '28 June 2023',
    type: 'Localized Waterlogging',
    severity: 'high',
    responseTime: '1.8 hours',
    rainfall: '62mm in 2 hours',
    hrvcScore: 74,
    uspsScore: 81,
    alertsIssued: 2,
    resourcesDeployed: 'Pumps (2)',
    resolution: 'Cleared within 3 hours.',
    impact: '200 residents affected'
  },
  {
    id: 3,
    ward: 'Kothrud',
    date: '15 May 2023',
    type: 'Drain Overflow',
    severity: 'monitor',
    responseTime: '1.2 hours',
    rainfall: '45mm in 1.5 hours',
    hrvcScore: 61,
    uspsScore: 68,
    alertsIssued: 1,
    resourcesDeployed: 'Field team (1)',
    resolution: 'Preventive action taken.',
    impact: 'Minimal impact'
  },
  {
    id: 4,
    ward: 'Hadapsar',
    date: '03 August 2022',
    type: 'Urban Flooding',
    severity: 'critical',
    responseTime: '3.1 hours',
    rainfall: '95mm in 4 hours',
    hrvcScore: 91,
    uspsScore: 94,
    alertsIssued: 4,
    resourcesDeployed: 'Pumps (6), Ambulances (3), Rescue boats (2)',
    resolution: 'Water drained within 6 hours.',
    impact: '800 residents evacuated, 1 injury'
  }
]

const severityConfig = {
  critical: { color: 'border-red-500 bg-red-50 dark:bg-red-900/10', badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  high: { color: 'border-orange-500 bg-orange-50 dark:bg-orange-900/10', badge: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' },
  monitor: { color: 'border-amber-500 bg-amber-50 dark:bg-amber-900/10', badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' }
}

export default function IncidentHistory() {
  const [selectedIncident, setSelectedIncident] = useState(null)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gov-text dark:text-gov-dark-text">
          Incident History
        </h2>
        <p className="text-sm text-gov-textSecondary dark:text-gray-400 mt-2">
          City learning memory system - Analyze past disasters and responses
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {incidents.map((incident) => (
          <div
            key={incident.id}
            onClick={() => setSelectedIncident(incident)}
            className={`group relative bg-gov-card dark:bg-gov-dark-card border-l-4 rounded-xl p-6 cursor-pointer hover:shadow-xl transition-all duration-300 ${severityConfig[incident.severity].color}`}
          >
            <div className="absolute top-4 right-4">
              <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase ${severityConfig[incident.severity].badge}`}>
                {incident.severity}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <MapPin className="w-5 h-5 text-gov-primary dark:text-blue-400" />
                <h3 className="text-xl font-bold text-gov-text dark:text-gov-dark-text">
                  {incident.ward}
                </h3>
              </div>
              <p className="text-lg font-semibold text-gov-textSecondary dark:text-gray-300">
                {incident.type}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Calendar className="w-4 h-4 text-gov-textSecondary dark:text-gray-400" />
                  <span className="text-xs font-semibold text-gov-textSecondary dark:text-gray-400 uppercase">Date</span>
                </div>
                <p className="text-sm font-bold text-gov-text dark:text-gov-dark-text">{incident.date}</p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Clock className="w-4 h-4 text-gov-textSecondary dark:text-gray-400" />
                  <span className="text-xs font-semibold text-gov-textSecondary dark:text-gray-400 uppercase">Response</span>
                </div>
                <p className="text-sm font-bold text-gov-text dark:text-gov-dark-text">{incident.responseTime}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-4">
                <div>
                  <p className="text-xs text-gov-textSecondary dark:text-gray-400">HRVC</p>
                  <p className="text-lg font-bold text-gov-text dark:text-gov-dark-text">{incident.hrvcScore}</p>
                </div>
                <div>
                  <p className="text-xs text-gov-textSecondary dark:text-gray-400">USPS</p>
                  <p className="text-lg font-bold text-gov-text dark:text-gov-dark-text">{incident.uspsScore}</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-gov-primary hover:bg-blue-800 text-white text-sm font-medium rounded-lg transition-colors group-hover:shadow-lg">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedIncident && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6 animate-fadeIn">
          <div className="bg-gov-card dark:bg-gov-dark-card rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden">
            <div className="sticky top-0 bg-gradient-to-r from-gov-primary to-blue-700 p-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {selectedIncident.ward} - Incident Analysis
                </h3>
                <p className="text-blue-100 text-sm mt-1">{selectedIncident.date}</p>
              </div>
              <button
                onClick={() => setSelectedIncident(null)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="p-8 space-y-6 overflow-y-auto max-h-[calc(85vh-100px)]">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-4 border-l-4 border-purple-500">
                  <p className="text-xs font-semibold text-purple-700 dark:text-purple-400 uppercase mb-2">HRVC Score</p>
                  <p className="text-4xl font-bold text-purple-900 dark:text-purple-300">{selectedIncident.hrvcScore}</p>
                  <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">Risk Assessment</p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4 border-l-4 border-blue-500">
                  <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase mb-2">USPS Score</p>
                  <p className="text-4xl font-bold text-blue-900 dark:text-blue-300">{selectedIncident.uspsScore}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">System Pressure</p>
                </div>

                <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-800/20 rounded-xl p-4 border-l-4 border-cyan-500">
                  <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase mb-2">Rainfall</p>
                  <p className="text-2xl font-bold text-cyan-900 dark:text-cyan-300">{selectedIncident.rainfall}</p>
                  <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-1">Recorded</p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                <h4 className="text-lg font-bold text-gov-text dark:text-gov-dark-text mb-4 flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
                  Disaster Classification
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gov-textSecondary dark:text-gray-400 mb-1">Type</p>
                    <p className="text-base font-semibold text-gov-text dark:text-gov-dark-text">{selectedIncident.type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gov-textSecondary dark:text-gray-400 mb-1">Severity</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold uppercase ${severityConfig[selectedIncident.severity].badge}`}>
                      {selectedIncident.severity}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gov-textSecondary dark:text-gray-400 mb-1">Response Time</p>
                    <p className="text-base font-semibold text-gov-text dark:text-gov-dark-text">{selectedIncident.responseTime}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gov-textSecondary dark:text-gray-400 mb-1">Alerts Issued</p>
                    <p className="text-base font-semibold text-gov-text dark:text-gov-dark-text">{selectedIncident.alertsIssued} alerts</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-4 border-green-500">
                <h4 className="text-lg font-bold text-green-900 dark:text-green-300 mb-3">
                  Resources Deployed
                </h4>
                <p className="text-sm text-green-800 dark:text-green-400">{selectedIncident.resourcesDeployed}</p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-4 border-blue-500">
                <h4 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-3">
                  Resolution Summary
                </h4>
                <p className="text-sm text-blue-800 dark:text-blue-400 mb-3">{selectedIncident.resolution}</p>
                <div className="pt-3 border-t border-blue-200 dark:border-blue-800">
                  <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase mb-1">Impact</p>
                  <p className="text-sm text-blue-800 dark:text-blue-400">{selectedIncident.impact}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
