import React from 'react'
import { Map, Camera, Route, Plus, Search, Menu } from 'lucide-react'

const AppShell = ({ children, currentView, onViewChange }) => {
  const navigationItems = [
    { id: 'map', label: 'Discover', icon: Map },
    { id: 'trails', label: 'Trails', icon: Route },
    { id: 'create', label: 'Create', icon: Plus },
  ]

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-md flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">AR Trailblazer</h1>
              <p className="text-sm text-text-secondary hidden sm:block">
                Discover augmented reality art
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-md sm:hidden">
              <Search className="w-5 h-5 text-text-secondary" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-md sm:hidden">
              <Menu className="w-5 h-5 text-text-secondary" />
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-surface border-t px-4 py-2 sm:hidden">
        <div className="flex justify-around">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex flex-col items-center py-2 px-3 rounded-md transition-colors ${
                  isActive 
                    ? 'text-primary bg-primary/10' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <div className="hidden sm:block fixed left-0 top-16 h-full w-64 bg-surface border-r">
        <nav className="p-4">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.id
              
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>
        </nav>
      </div>
    </div>
  )
}

export default AppShell