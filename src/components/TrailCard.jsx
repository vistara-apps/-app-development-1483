import React from 'react'
import { MapPin, User, Calendar, Eye, Star } from 'lucide-react'

const TrailCard = ({ trail, contentCount }) => {
  return (
    <div className="card hover:shadow-lg transition-shadow cursor-pointer group">
      <div className="relative h-48 -m-6 mb-4 rounded-t-lg overflow-hidden">
        <img 
          src={trail.thumbnailUrl}
          alt={trail.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute bottom-3 left-3 text-white">
          <div className="flex items-center space-x-1 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{contentCount} location{contentCount !== 1 ? 's' : ''}</span>
          </div>
        </div>
        <button className="absolute top-3 right-3 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100">
          <Star className="w-4 h-4" />
        </button>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
          {trail.name}
        </h3>
        
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {trail.description}
        </p>

        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <User className="w-4 h-4" />
            <span>Created by {trail.creatorName}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Calendar className="w-4 h-4" />
            <span>{new Date(trail.creationDate).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-1 text-sm text-text-secondary">
            <Eye className="w-4 h-4" />
            <span>Public trail</span>
          </div>
          
          <button className="text-primary font-medium text-sm hover:text-primary/80 transition-colors">
            Explore →
          </button>
        </div>
      </div>
    </div>
  )
}

export default TrailCard