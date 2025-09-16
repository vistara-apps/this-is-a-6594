import React from 'react'
import { Settings, Mail, Bell, Shield, CreditCard } from 'lucide-react'

export default function SettingsView() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-textPrimary mb-8">Settings</h1>
      
      <div className="grid gap-6 max-w-2xl">
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-6 h-6 text-primary" />
            <h2 className="text-lg font-semibold text-textPrimary">Email Accounts</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-textPrimary">user@gmail.com</p>
                <p className="text-sm text-textSecondary">Connected via Google OAuth</p>
              </div>
              <span className="px-2 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                Connected
              </span>
            </div>
            <button className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-textSecondary hover:border-primary hover:text-primary transition-colors">
              + Add Another Account
            </button>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-6 h-6 text-primary" />
            <h2 className="text-lg font-semibold text-textPrimary">Notifications</h2>
          </div>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-textPrimary">Email notifications for urgent emails</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-textPrimary">Desktop notifications</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="rounded" />
              <span className="text-textPrimary">Weekly summary emails</span>
            </label>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="w-6 h-6 text-primary" />
            <h2 className="text-lg font-semibold text-textPrimary">Subscription</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-textPrimary">Free Plan</p>
                <p className="text-sm text-textSecondary">100 automations per month</p>
              </div>
              <button className="btn-primary">Upgrade to Pro</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-lg font-semibold text-textPrimary">Privacy & Security</h2>
          </div>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-textPrimary">Enable AI processing for email content</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-textPrimary">Store email metadata for analytics</span>
            </label>
            <button className="text-red-600 hover:underline">
              Delete all data and close account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}