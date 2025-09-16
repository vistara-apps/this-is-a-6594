import React from 'react'
import { BarChart3, TrendingUp, Clock, Mail } from 'lucide-react'

export default function AnalyticsView() {
  return (
    <div className="p-6">
      <div className="text-center py-20">
        <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-textPrimary mb-2">
          Analytics & Insights
        </h2>
        <p className="text-textSecondary mb-6">
          Email productivity analytics and insights coming soon
        </p>
        <button className="btn-primary">
          Request Early Access
        </button>
      </div>
    </div>
  )
}