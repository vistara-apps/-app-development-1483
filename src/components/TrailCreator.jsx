import React, { useState } from 'react'
import { ArrowLeft, Plus, X, MapPin, Save, Image, Upload } from 'lucide-react'
import { useARContent } from '../context/ARContentContext'

const TrailCreator = ({ onBack }) => {
  const { arContent, addTrail } = useARContent()
  const [trailData, setTrailData] = useState({
    name: '',
    description: '',
    isPublic: true,
    thumbnailUrl: '',
    contentIds: []
  })

  const [selectedContent, setSelectedContent] = useState([])

  const handleContentToggle = (content) => {
    setSelectedContent(prev => {
      const isSelected = prev.some(item => item.contentId === content.contentId)
      if (isSelected) {
        return prev.filter(item => item.contentId !== content.contentId)
      } else {
        return [...prev, content]
      }
    })
  }

  const handleSaveTrail = () => {
    if (!trailData.name.trim()) {
      alert('Please enter a trail name')
      return
    }

    if (selectedContent.length === 0) {
      alert('Please select at least one AR experience')
      return
    }

    const newTrail = {
      ...trailData,
      contentIds: selectedContent.map(content => content.contentId),
      thumbnailUrl: selectedContent[0]?.thumbnailUrl || 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400'
    }

    addTrail(newTrail)
    alert('Trail created successfully!')
    onBack()
  }

  return (
    <div className="h-full flex flex-col sm:ml-64">
      {/* Header */}
      <div className="bg-surface border-b p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-md"
            >
              <ArrowLeft className="w-5 h-5 text-text-secondary" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">Create AR Trail</h1>
              <p className="text-text-secondary">Curate a collection of AR experiences</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Basic Information */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Trail Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Trail Name *
                </label>
                <input
                  type="text"
                  value={trailData.name}
                  onChange={(e) => setTrailData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter a descriptive name for your trail"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Description
                </label>
                <textarea
                  value={trailData.description}
                  onChange={(e) => setTrailData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what visitors will experience on this trail"
                  rows={3}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={trailData.isPublic}
                  onChange={(e) => setTrailData(prev => ({ ...prev, isPublic: e.target.checked }))}
                  className="rounded"
                />
                <label htmlFor="isPublic" className="text-sm text-text-primary">
                  Make this trail public (others can discover and follow it)
                </label>
              </div>
            </div>
          </div>

          {/* Content Selection */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-text-primary">
                Select AR Experiences ({selectedContent.length})
              </h2>
              <button className="btn-secondary flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add New</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {arContent.map((content) => {
                const isSelected = selectedContent.some(item => item.contentId === content.contentId)
                
                return (
                  <div
                    key={content.contentId}
                    onClick={() => handleContentToggle(content)}
                    className={`
                      relative cursor-pointer rounded-lg border-2 transition-all
                      ${isSelected 
                        ? 'border-primary bg-primary/5' 
                        : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <div className="p-4">
                      <div className="aspect-video mb-3 rounded-md overflow-hidden">
                        <img 
                          src={content.thumbnailUrl}
                          alt={content.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <h3 className="font-medium text-text-primary mb-1 line-clamp-1">
                        {content.title}
                      </h3>
                      
                      <p className="text-sm text-text-secondary mb-2 line-clamp-2">
                        {content.description}
                      </p>
                      
                      <div className="flex items-center space-x-2 text-xs text-text-secondary">
                        <MapPin className="w-3 h-3" />
                        <span>by {content.creatorName}</span>
                      </div>

                      {content.isPremium && (
                        <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-1 rounded text-xs">
                          Premium
                        </div>
                      )}
                    </div>

                    {isSelected && (
                      <div className="absolute inset-0 bg-primary/10 rounded-lg flex items-center justify-center">
                        <div className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center">
                          ✓
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Preview */}
          {selectedContent.length > 0 && (
            <div className="card">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Trail Preview</h2>
              
              <div className="space-y-3">
                {selectedContent.map((content, index) => (
                  <div key={content.contentId} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-md">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <img 
                      src={content.thumbnailUrl}
                      alt={content.title}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-text-primary">{content.title}</h4>
                      <p className="text-sm text-text-secondary">by {content.creatorName}</p>
                    </div>
                    <button
                      onClick={() => handleContentToggle(content)}
                      className="p-1 hover:bg-gray-200 rounded"
                    >
                      <X className="w-4 h-4 text-text-secondary" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-4 pb-8">
            <button 
              onClick={handleSaveTrail}
              className="btn-primary flex items-center space-x-2"
              disabled={!trailData.name.trim() || selectedContent.length === 0}
            >
              <Save className="w-5 h-5" />
              <span>Create Trail</span>
            </button>
            <button 
              onClick={onBack}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrailCreator