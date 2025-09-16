import React, { useState } from 'react'
import { Search, Filter, MapPin, Star, DollarSign } from 'lucide-react'
import { useARContent } from '../context/ARContentContext'
import PoiMarker from './PoiMarker'
import ContentModal from './ContentModal'

const MapView = ({ onContentSelect, onViewAR }) => {
  const { arContent, userLocation } = useARContent()
  const [selectedContent, setSelectedContent] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('all')

  const filteredContent = arContent.filter(content => {
    const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         content.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesFilter = filterType === 'all' || content.type === filterType
    return matchesSearch && matchesFilter
  })

  const handleMarkerClick = (content) => {
    setSelectedContent(content)
    onContentSelect(content)
  }

  const handleViewInAR = () => {
    onViewAR()
    setSelectedContent(null)
  }

  return (
    <div className="h-full flex flex-col sm:ml-64">
      {/* Search and Filter Bar */}
      <div className="bg-surface border-b p-4">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search AR experiences..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {['all', 'sculpture', 'historical', 'installation', 'mural', 'sponsored'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  filterType === type
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative bg-gradient-to-br from-blue-50 to-green-50">
        {/* Simulated Map Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-blue-100 via-green-100 to-yellow-100"></div>
          {/* Grid overlay to simulate map */}
          <div className="absolute inset-0 opacity-30" 
               style={{
                 backgroundImage: `
                   linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                   linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                 `,
                 backgroundSize: '50px 50px'
               }}>
          </div>
        </div>

        {/* User Location Indicator */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-blue-500 rounded-full opacity-30 animate-ping"></div>
        </div>

        {/* AR Content Markers */}
        {filteredContent.map((content, index) => (
          <PoiMarker
            key={content.contentId}
            content={content}
            position={{
              top: `${20 + (index % 3) * 30}%`,
              left: `${30 + (index % 4) * 20}%`
            }}
            onClick={() => handleMarkerClick(content)}
          />
        ))}

        {/* Map Controls */}
        <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
          <button className="bg-surface p-3 rounded-md shadow-card hover:shadow-lg transition-shadow">
            <MapPin className="w-5 h-5 text-text-secondary" />
          </button>
          <button className="bg-surface p-3 rounded-md shadow-card hover:shadow-lg transition-shadow">
            <Filter className="w-5 h-5 text-text-secondary" />
          </button>
        </div>

        {/* Content Count */}
        <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-sm px-4 py-2 rounded-md shadow-card">
          <p className="text-sm font-medium text-text-primary">
            {filteredContent.length} AR experience{filteredContent.length !== 1 ? 's' : ''} nearby
          </p>
        </div>
      </div>

      {/* Content Modal */}
      {selectedContent && (
        <ContentModal
          content={selectedContent}
          onClose={() => setSelectedContent(null)}
          onViewInAR={handleViewInAR}
        />
      )}
    </div>
  )
}

export default MapView