import React, { createContext, useContext, useState } from 'react'

const ARContentContext = createContext()

// Mock AR content data
const mockARContent = [
  {
    contentId: '1',
    title: 'Digital Dragon Sculpture',
    description: 'An ancient dragon comes to life in this stunning AR experience. Watch as it breathes fire and interacts with the environment.',
    contentUrl: '/models/dragon.glb',
    thumbnailUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    creatorId: 'artist1',
    creatorName: 'Maya Chen',
    uploadDate: '2024-01-15',
    location: { lat: 40.7128, lng: -74.0060 },
    anchorType: 'GPS',
    tags: ['sculpture', 'fantasy', 'interactive'],
    isPremium: true,
    price: 2.99,
    type: 'sculpture'
  },
  {
    contentId: '2',
    title: 'Historical Battle Recreation',
    description: 'Witness the Revolutionary War battle that took place on this very ground. Experience history like never before.',
    contentUrl: '/models/battle.glb',
    thumbnailUrl: 'https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=400',
    creatorId: 'historian1',
    creatorName: 'Dr. James Wilson',
    uploadDate: '2024-01-10',
    location: { lat: 40.7614, lng: -73.9776 },
    anchorType: 'GPS',
    tags: ['history', 'education', 'war'],
    isPremium: false,
    price: 0,
    type: 'historical'
  },
  {
    contentId: '3',
    title: 'Blooming Garden Portal',
    description: 'Step through a magical portal into a world of giant flowers and floating butterflies.',
    contentUrl: '/models/garden.glb',
    thumbnailUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
    creatorId: 'artist2',
    creatorName: 'Luna Park Studios',
    uploadDate: '2024-01-20',
    location: { lat: 40.7831, lng: -73.9712 },
    anchorType: 'GPS',
    tags: ['nature', 'fantasy', 'portal'],
    isPremium: true,
    price: 1.99,
    type: 'installation'
  },
  {
    contentId: '4',
    title: 'Street Art Come Alive',
    description: 'Watch this famous mural transform into a living, breathing work of art with animated characters.',
    contentUrl: '/models/mural.glb',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400',
    creatorId: 'artist3',
    creatorName: 'UrbanAR Collective',
    uploadDate: '2024-01-25',
    location: { lat: 40.7505, lng: -73.9934 },
    anchorType: 'image',
    tags: ['street-art', 'animation', 'urban'],
    isPremium: false,
    price: 0,
    type: 'mural'
  },
  {
    contentId: '5',
    title: 'Starbucks Future Store',
    description: 'Experience the coffee shop of tomorrow with holographic menus and AI baristas.',
    contentUrl: '/models/future-store.glb',
    thumbnailUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400',
    creatorId: 'sponsor1',
    creatorName: 'Starbucks Innovation Lab',
    uploadDate: '2024-01-30',
    location: { lat: 40.7282, lng: -74.0776 },
    anchorType: 'GPS',
    tags: ['sponsored', 'technology', 'retail'],
    isPremium: false,
    price: 0,
    type: 'sponsored',
    isSponsored: true
  }
]

const mockTrails = [
  {
    trailId: '1',
    name: 'Downtown Art Discovery',
    description: 'Explore the hidden art gems in downtown Manhattan',
    creatorId: 'user1',
    creatorName: 'Alex Rivera',
    creationDate: '2024-01-15',
    isPublic: true,
    contentIds: ['1', '2', '4'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400'
  },
  {
    trailId: '2',
    name: 'Central Park Magic',
    description: 'Discover magical AR experiences throughout Central Park',
    creatorId: 'user2',
    creatorName: 'Sarah Kim',
    creationDate: '2024-01-20',
    isPublic: true,
    contentIds: ['3'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400'
  }
]

export function ARContentProvider({ children }) {
  const [arContent, setARContent] = useState(mockARContent)
  const [trails, setTrails] = useState(mockTrails)
  const [userLocation, setUserLocation] = useState({ lat: 40.7128, lng: -74.0060 })

  const addTrail = (trail) => {
    const newTrail = {
      ...trail,
      trailId: Date.now().toString(),
      creationDate: new Date().toISOString().split('T')[0],
      creatorId: 'current-user',
      creatorName: 'You'
    }
    setTrails(prev => [...prev, newTrail])
  }

  const addARContent = (content) => {
    const newContent = {
      ...content,
      contentId: Date.now().toString(),
      uploadDate: new Date().toISOString().split('T')[0],
      creatorId: 'current-user',
      creatorName: 'You'
    }
    setARContent(prev => [...prev, newContent])
  }

  const getTrailContent = (trailId) => {
    const trail = trails.find(t => t.trailId === trailId)
    if (!trail) return []
    return arContent.filter(content => trail.contentIds.includes(content.contentId))
  }

  const value = {
    arContent,
    trails,
    userLocation,
    setUserLocation,
    addTrail,
    addARContent,
    getTrailContent
  }

  return (
    <ARContentContext.Provider value={value}>
      {children}
    </ARContentContext.Provider>
  )
}

export function useARContent() {
  const context = useContext(ARContentContext)
  if (!context) {
    throw new Error('useARContent must be used within ARContentProvider')
  }
  return context
}