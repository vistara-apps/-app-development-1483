import React, { useState } from 'react'
import AppShell from './components/AppShell'
import MapView from './components/MapView'
import ARViewer from './components/ARViewer'
import TrailCreator from './components/TrailCreator'
import TrailsView from './components/TrailsView'
import { ARContentProvider } from './context/ARContentContext'

function App() {
  const [currentView, setCurrentView] = useState('map')
  const [selectedContent, setSelectedContent] = useState(null)

  const renderCurrentView = () => {
    switch (currentView) {
      case 'map':
        return (
          <MapView 
            onContentSelect={setSelectedContent}
            onViewAR={() => setCurrentView('ar')}
          />
        )
      case 'ar':
        return (
          <ARViewer 
            content={selectedContent}
            onBack={() => setCurrentView('map')}
          />
        )
      case 'trails':
        return <TrailsView />
      case 'create':
        return (
          <TrailCreator 
            onBack={() => setCurrentView('trails')}
          />
        )
      default:
        return (
          <MapView 
            onContentSelect={setSelectedContent}
            onViewAR={() => setCurrentView('ar')}
          />
        )
    }
  }

  return (
    <ARContentProvider>
      <div className="min-h-screen bg-bg">
        <AppShell 
          currentView={currentView}
          onViewChange={setCurrentView}
        >
          {renderCurrentView()}
        </AppShell>
      </div>
    </ARContentProvider>
  )
}

export default App