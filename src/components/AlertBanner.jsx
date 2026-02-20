import { AlertCircle, X } from 'lucide-react'

export default function AlertBanner({ onClose }) {
  return (
    <div className="bg-amber-50 dark:bg-amber-900/20 border-b border-amber-200 dark:border-amber-800 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="text-sm font-medium text-amber-900 dark:text-amber-300">
              Risk Level Escalation Detected
            </p>
            <p className="text-xs text-amber-700 dark:text-amber-400">
              Ward 7 and Ward 12 have crossed critical threshold. Review operational recommendations.
            </p>
          </div>
        </div>
        
        <button
          onClick={onClose}
          className="p-1 hover:bg-amber-100 dark:hover:bg-amber-900/40 rounded transition-colors"
        >
          <X className="w-4 h-4 text-amber-600 dark:text-amber-400" />
        </button>
      </div>
    </div>
  )
}
