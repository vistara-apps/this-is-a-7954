import React from 'react'
import { TrendingUp, Sparkles, Eye } from 'lucide-react'

interface TrendTagProps {
  variant: 'hot' | 'new' | 'niche'
}

const TrendTag: React.FC<TrendTagProps> = ({ variant }) => {
  const configs = {
    hot: {
      icon: TrendingUp,
      label: 'Hot',
      className: 'bg-red-500/20 text-red-400 border-red-500/30'
    },
    new: {
      icon: Sparkles,
      label: 'New',
      className: 'bg-green-500/20 text-green-400 border-green-500/30'
    },
    niche: {
      icon: Eye,
      label: 'Niche',
      className: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
    }
  }

  const config = configs[variant]
  const Icon = config.icon

  return (
    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${config.className}`}>
      <Icon className="w-3 h-3" />
      <span>{config.label}</span>
    </div>
  )
}

export default TrendTag