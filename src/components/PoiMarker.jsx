import React from 'react'
import { MapPin, Crown, Zap } from 'lucide-react'

const PoiMarker = ({ content, position, onClick }) => {
  const getMarkerIcon = () => {
    if (content.isSponsored) return <Zap className="w-4 h-4" />
    if (content.isPremium) return <Crown className="w-4 h-4" />
    return <MapPin className="w-4 h-4" />
  }

  const getMarkerColor = () => {
    if (content.isSponsored) return 'bg-yellow-500 border-yellow-600'
    if (content.isPremium) return 'bg-purple-500 border-purple-600'
    return 'bg-primary border-primary/80'
  }

  return (
    <div 
      className="absolute z-20 cursor-pointer transform -translate-x-1/2 -translate-y-full"
      style={position}
      onClick={onClick}
    >
      {/* Marker Pin */}
      <div className={`
        relative w-8 h-8 ${getMarkerColor()} text-white rounded-full 
        border-2 shadow-lg hover:scale-110 transition-transform
        flex items-center justify-center
      `}>
        {getMarkerIcon()}
        
        {/* Pin tail */}
        <div className={`
          absolute top-full left-1/2 transform -translate-x-1/2 
          w-0 h-0 border-l-2 border-r-2 border-t-4 border-transparent
          ${content.isSponsored ? 'border-t-yellow-500' : 
            content.isPremium ? 'border-t-purple-500' : 'border-t-primary'}
        `}></div>
      </div>

      {/* Hover tooltip */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 hover:opacity-100 transition-opacity">
        <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
          {content.title}
        </div>
      </div>
    </div>
  )
}

export default PoiMarker