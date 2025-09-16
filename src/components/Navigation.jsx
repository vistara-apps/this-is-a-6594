import React from 'react'
import { Mail, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navigation({ onShowAuth, isAuthenticated }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="relative z-50 bg-black/20 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Mail className="w-8 h-8 text-pink-500" />
            <span className="text-xl font-bold text-white">FlowMail Pro</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#support" className="text-gray-300 hover:text-white transition-colors">
              Support
            </a>
            {isAuthenticated ? (
              <a href="/dashboard" className="btn-primary">
                Dashboard
              </a>
            ) : (
              <button onClick={onShowAuth} className="btn-primary">
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/40 backdrop-blur-sm rounded-lg mt-2">
              <a href="#features" className="block px-3 py-2 text-gray-300 hover:text-white">
                Features
              </a>
              <a href="#pricing" className="block px-3 py-2 text-gray-300 hover:text-white">
                Pricing
              </a>
              <a href="#support" className="block px-3 py-2 text-gray-300 hover:text-white">
                Support
              </a>
              {isAuthenticated ? (
                <a href="/dashboard" className="block px-3 py-2 text-pink-400">
                  Dashboard
                </a>
              ) : (
                <button 
                  onClick={onShowAuth}
                  className="block w-full text-left px-3 py-2 text-pink-400"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}