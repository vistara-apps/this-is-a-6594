import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import AuthModal from './components/AuthModal'

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Routes>
          <Route 
            path="/" 
            element={
              <LandingPage 
                onShowAuth={() => setShowAuthModal(true)}
                isAuthenticated={isAuthenticated}
              />
            } 
          />
          <Route 
            path="/dashboard/*" 
            element={
              isAuthenticated ? (
                <Dashboard />
              ) : (
                <LandingPage onShowAuth={() => setShowAuthModal(true)} />
              )
            } 
          />
        </Routes>
        
        {showAuthModal && (
          <AuthModal
            onClose={() => setShowAuthModal(false)}
            onAuthenticate={() => {
              setIsAuthenticated(true)
              setShowAuthModal(false)
            }}
          />
        )}
      </div>
    </AppProvider>
  )
}

export default App