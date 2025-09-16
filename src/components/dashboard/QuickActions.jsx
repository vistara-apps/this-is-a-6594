import React, { useState } from 'react'
import { 
  Brain, 
  Zap, 
  Clock, 
  Tag, 
  Forward, 
  FileText,
  Calendar,
  CheckSquare
} from 'lucide-react'

export default function QuickActions() {
  const [isProcessing, setIsProcessing] = useState(null)

  const handleAction = async (actionType) => {
    setIsProcessing(actionType)
    
    // Simulate AI processing
    setTimeout(() => {
      setIsProcessing(null)
      alert(`${actionType} completed!`)
    }, 2000)
  }

  const quickActions = [
    {
      id: 'summarize',
      title: 'Summarize Thread',
      description: 'Get a concise summary of this email conversation',
      icon: FileText,
      color: 'purple'
    },
    {
      id: 'extract-tasks',
      title: 'Extract Tasks',
      description: 'Find and list action items from this email',
      icon: CheckSquare,
      color: 'blue'
    },
    {
      id: 'schedule-follow-up',
      title: 'Schedule Follow-up',
      description: 'Set a reminder to follow up on this email',
      icon: Calendar,
      color: 'green'
    },
    {
      id: 'suggest-reply',
      title: 'Suggest Reply',
      description: 'Generate AI-powered reply suggestions',
      icon: Brain,
      color: 'pink'
    },
    {
      id: 'auto-tag',
      title: 'Auto Tag',
      description: 'Automatically categorize this email',
      icon: Tag,
      color: 'yellow'
    },
    {
      id: 'create-automation',
      title: 'Create Rule',
      description: 'Set up automation for similar emails',
      icon: Zap,
      color: 'orange'
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      purple: 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100',
      blue: 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100',
      green: 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100',
      pink: 'bg-pink-50 border-pink-200 text-pink-700 hover:bg-pink-100',
      yellow: 'bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100',
      orange: 'bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100'
    }
    return colors[color] || colors.purple
  }

  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <Brain className="w-6 h-6 text-primary" />
        <h2 className="text-lg font-semibold text-textPrimary">AI Quick Actions</h2>
      </div>

      <div className="space-y-3">
        {quickActions.map((action) => {
          const Icon = action.icon
          const isActive = isProcessing === action.id
          
          return (
            <button
              key={action.id}
              onClick={() => handleAction(action.id)}
              disabled={isActive}
              className={`w-full p-4 border rounded-lg text-left transition-colors ${
                isActive 
                  ? 'bg-gray-100 border-gray-300 cursor-not-allowed' 
                  : getColorClasses(action.color)
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${
                  isActive ? 'bg-gray-200' : `bg-${action.color}-100`
                }`}>
                  {isActive ? (
                    <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium mb-1">{action.title}</h3>
                  <p className="text-sm opacity-75">{action.description}</p>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Recent AI Actions */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-textSecondary mb-4">Recent AI Actions</h3>
        <div className="space-y-2">
          <div className="text-sm text-textSecondary">
            <span className="font-medium">Summarized</span> Q4 Marketing Campaign thread
          </div>
          <div className="text-sm text-textSecondary">
            <span className="font-medium">Auto-tagged</span> 3 emails as "Invoice"
          </div>
          <div className="text-sm text-textSecondary">
            <span className="font-medium">Suggested replies</span> for 2 emails
          </div>
        </div>
      </div>

      {/* AI Usage Stats */}
      <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
        <h3 className="text-sm font-medium text-textPrimary mb-2">AI Usage Today</h3>
        <div className="flex justify-between text-sm">
          <span className="text-textSecondary">Actions used:</span>
          <span className="font-medium">12 / 50</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div className="bg-primary h-2 rounded-full w-1/4"></div>
        </div>
      </div>
    </div>
  )
}