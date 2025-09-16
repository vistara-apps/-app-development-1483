import React, { useState, useEffect } from 'react'
import { ArrowLeft, RotateCcw, Maximize, Volume2, VolumeX, Info } from 'lucide-react'

const ARViewer = ({ content, onBack }) => {
  const [isLoading, setIsLoading] = useState(true)
  const [isAudioEnabled, setIsAudioEnabled] = useState(true)
  const [showInfo, setShowInfo] = useState(false)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (!content) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-900">
        <p className="text-white">No AR content selected</p>
      </div>
    )
  }

  return (
    <div className="h-full relative bg-gray-900 overflow-hidden">
      {/* Simulated Camera View */}
      <div className="absolute inset-0">
        {/* Camera feed simulation */}
        <div className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 relative">
          {/* Simulated camera grain/noise */}
          <div className="absolute inset-0 opacity-20" 
               style={{
                 backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                 backgroundSize: '10px 10px',
                 animation: 'grain 0.1s infinite'
               }}>
          </div>
          
          {/* AR Content Overlay */}
          {!isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative animate-fade-in">
                {/* Simulated 3D AR object */}
                <div className="w-64 h-64 relative">
                  <img 
                    src={content.thumbnailUrl}
                    alt={content.title}
                    className="w-full h-full object-cover rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300"
                    style={{
                      filter: 'drop-shadow(0 0 30px rgba(138, 43, 226, 0.5))'
                    }}
                  />
                  
                  {/* AR anchor points */}
                  <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 border-cyan-400 animate-pulse"></div>
                  <div className="absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 border-cyan-400 animate-pulse"></div>
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 border-cyan-400 animate-pulse"></div>
                  <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 border-cyan-400 animate-pulse"></div>
                  
                  {/* Floating particles */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-60"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animation: `float ${2 + Math.random() * 2}s ease-in-out infinite alternate`
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
                
                {/* AR Information Panel */}
                {showInfo && (
                  <div className="absolute top-0 left-full ml-4 bg-black/80 text-white p-4 rounded-lg max-w-xs animate-slide-up">
                    <h3 className="font-bold mb-2">{content.title}</h3>
                    <p className="text-sm opacity-80">{content.description}</p>
                    <div className="mt-2 text-xs opacity-60">
                      Created by {content.creatorName}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg font-medium">Initializing AR...</p>
            <p className="text-sm opacity-80 mt-2">Detecting surfaces and lighting</p>
          </div>
        </div>
      )}

      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
        <button 
          onClick={onBack}
          className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <div className="bg-black/50 text-white px-4 py-2 rounded-full">
          <span className="text-sm font-medium">{content.title}</span>
        </div>
        
        <button 
          onClick={() => setShowInfo(!showInfo)}
          className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
        >
          <Info className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-center items-center space-x-4 z-10">
        <button className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors">
          <RotateCcw className="w-6 h-6" />
        </button>
        
        <button 
          onClick={() => setIsAudioEnabled(!isAudioEnabled)}
          className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
        >
          {isAudioEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
        </button>
        
        <button className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors">
          <Maximize className="w-6 h-6" />
        </button>
      </div>

      {/* AR Status Indicators */}
      <div className="absolute top-20 left-4 space-y-2 z-10">
        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs flex items-center space-x-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <span>AR Active</span>
        </div>
        <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs">
          Surface Detected
        </div>
      </div>
    </div>
  )
}

export default ARViewer