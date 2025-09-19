import React from 'react'
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react'

interface AlertBannerProps {
  variant: 'info' | 'success' | 'warning'
  title: string
  message: string
  time?: string
  onDismiss?: () => void
}

const AlertBanner: React.FC<AlertBannerProps> = ({ variant, title, message, time, onDismiss }) => {
  const configs = {
    info: {
      icon: Info,
      className: 'bg-blue-500/10 border-blue-500/30 text-blue-400'
    },
    success: {
      icon: CheckCircle,
      className: 'bg-green-500/10 border-green-500/30 text-green-400'
    },
    warning: {
      icon: AlertCircle,
      className: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
    }
  }

  const config = configs[variant]
  const Icon = config.icon

  return (
    <div className={`p-4 rounded-lg border flex items-start space-x-3 ${config.className}`}>
      <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h4 className="font-medium text-text-primary">{title}</h4>
            <p className="text-text-secondary text-sm mt-1">{message}</p>
            {time && <p className="text-text-secondary text-xs mt-2">{time}</p>}
          </div>
          {onDismiss && (
            <button 
              onClick={onDismiss}
              className="text-text-secondary hover:text-text-primary ml-4"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default AlertBanner