import { useState } from 'react'

const mockGridData = Array.from({ length: 12 }, (_, i) => 
  Array.from({ length: 16 }, (_, j) => {
    const hrvcScore = Math.floor(Math.random() * 100)
    const uspsScore = Math.floor(Math.random() * 100)
    const compositeRisk = Math.floor((hrvcScore * 0.6) + (uspsScore * 0.4))
    return {
      id: `${i}-${j}`,
      risk: compositeRisk > 75 ? 'critical' : compositeRisk > 55 ? 'high' : compositeRisk > 35 ? 'monitor' : 'safe',
      ward: `Ward ${Math.floor(Math.random() * 15) + 1}`,
      hrvcScore,
      uspsScore,
      compositeRisk,
      elevation: Math.floor(Math.random() * 50) + 500,
      population: Math.floor(Math.random() * 500) + 100
    }
  })
)

const riskColors = {
  safe: 'bg-risk-safe',
  monitor: 'bg-risk-monitor',
  high: 'bg-risk-high',
  critical: 'bg-risk-critical'
}

export default function RiskMap({ onCellClick }) {
  const [hoveredCell, setHoveredCell] = useState(null)

  return (
    <div className="h-full bg-gov-card dark:bg-gov-dark-card rounded-lg shadow-sm p-4">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-gov-text dark:text-gov-dark-text">
          Live Risk Intelligence Map <span className="text-xs text-gov-textSecondary dark:text-gray-400 font-normal">(250m × 250m Grid)</span>
        </h2>
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-risk-safe rounded"></div>
            <span className="text-gov-textSecondary dark:text-gray-400">Safe</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-risk-monitor rounded"></div>
            <span className="text-gov-textSecondary dark:text-gray-400">Monitor</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-risk-high rounded"></div>
            <span className="text-gov-textSecondary dark:text-gray-400">High</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-risk-critical rounded"></div>
            <span className="text-gov-textSecondary dark:text-gray-400">Critical</span>
          </div>
        </div>
      </div>

      <div className="relative h-[calc(100%-40px)] bg-gray-50 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="grid grid-cols-16 gap-0 h-full p-2">
          {mockGridData.flat().map((cell) => (
            <div
              key={cell.id}
              className={`${riskColors[cell.risk]} opacity-70 hover:opacity-100 transition-all cursor-pointer border border-white dark:border-gray-900`}
              onMouseEnter={() => setHoveredCell(cell)}
              onMouseLeave={() => setHoveredCell(null)}
              onClick={() => onCellClick(cell)}
            />
          ))}
        </div>

        {hoveredCell && (
          <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
            <p className="text-sm font-semibold text-gov-text dark:text-gov-dark-text">
              Cell {hoveredCell.id} • {hoveredCell.ward}
            </p>
            <div className="mt-2 space-y-1">
              <p className="text-xs text-gov-textSecondary dark:text-gray-400">
                Composite Risk: <span className="font-medium text-gov-text dark:text-gov-dark-text">{hoveredCell.compositeRisk}</span>
              </p>
              <p className="text-xs text-gov-textSecondary dark:text-gray-400">
                HRVC: {hoveredCell.hrvcScore} • USPS: {hoveredCell.uspsScore}
              </p>
              <p className="text-xs text-gov-textSecondary dark:text-gray-400">
                Elevation: {hoveredCell.elevation}m • Pop: {hoveredCell.population}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
