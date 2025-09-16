import React from 'react'
import { Users, Clock, MessageSquare, CheckCircle } from 'lucide-react'

export default function TeamView() {
  return (
    <div className="p-6">
      <div className="text-center py-20">
        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-textPrimary mb-2">
          Team Collaboration
        </h2>
        <p className="text-textSecondary mb-6">
          Shared inboxes and team collaboration features coming soon
        </p>
        <button className="btn-primary">
          Request Early Access
        </button>
      </div>
    </div>
  )
}