import React from 'react'
import { X, Star, MapPin, User, Tag, DollarSign, Play } from 'lucide-react'

const ContentModal = ({ content, onClose, onViewInAR }) => {
  if (!content) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-surface rounded-t-xl sm:rounded-xl w-full max-w-lg max-h-[80vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="relative">
          <img 
            src={content.thumbnailUrl} 
            alt={content.title}
            className="w-full h-48 object-cover rounded-t-xl sm:rounded-t-xl"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          {content.isPremium && (
            <div className="absolute top-4 left-4 bg-purple-500 text-white px-2 py-1 rounded-full flex items-center space-x-1">
              <DollarSign className="w-3 h-3" />
              <span className="text-xs font-medium">${content.price}</span>
            </div>
          )}
          
          {content.isSponsored && (
            <div className="absolute top-4 left-4 bg-yellow-500 text-white px-2 py-1 rounded-full">
              <span className="text-xs font-medium">Sponsored</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="text-2xl font-bold text-text-primary mb-2">{content.title}</h2>
          
          <div className="flex items-center space-x-4 text-sm text-text-secondary mb-4">
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{content.creatorName}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>50m away</span>
            </div>
          </div>

          <p className="text-text-secondary mb-4 leading-relaxed">
            {content.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {content.tags.map((tag) => (
              <span 
                key={tag}
                className="inline-flex items-center space-x-1 bg-gray-100 text-text-secondary px-2 py-1 rounded-full text-xs"
              >
                <Tag className="w-3 h-3" />
                <span>{tag}</span>
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button 
              onClick={onViewInAR}
              className="flex-1 bg-primary text-white px-6 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
            >
              <Play className="w-5 h-5" />
              <span>View in AR</span>
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-md font-medium text-text-primary hover:bg-gray-50 transition-colors">
              <Star className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContentModal