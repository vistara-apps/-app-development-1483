import React, { useState } from 'react'
import { Plus, Search, MapPin, User, Calendar, Eye } from 'lucide-react'
import { useARContent } from '../context/ARContentContext'
import TrailCard from './TrailCard'

const TrailsView = () => {
  const { trails, getTrailContent } = useARContent()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTrails = trails.filter(trail =>
    trail.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trail.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="h-full flex flex-col sm:ml-64">
      {/* Header */}
      <div className="bg-surface border-b p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl font-bold text-text-primary">AR Trails</h1>
              <p className="text-text-secondary">Discover curated AR experiences</p>
            </div>
            
            <button className="btn-primary flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Create Trail</span>
            </button>
          </div>
          
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search trails..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>
      </div>

      {/* Trails Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-7xl mx-auto">
          {filteredTrails.length === 0 ? (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">No trails found</h3>
              <p className="text-text-secondary">
                {searchQuery ? 'Try adjusting your search terms.' : 'Be the first to create an AR trail!'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTrails.map((trail) => (
                <TrailCard 
                  key={trail.trailId} 
                  trail={trail}
                  contentCount={getTrailContent(trail.trailId).length}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TrailsView