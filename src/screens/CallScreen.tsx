import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import type { PracticeCard, AICharacter } from '../types'

const mockPracticeCards: PracticeCard[] = [
  {
    id: '1',
    title: 'Favorite Animals',
    description: 'Talk about your favorite animals and pets',
    image: '',
    badge: 'Be first!',
  },
  {
    id: '2',
    title: 'Hobbies',
    description: 'Share your hobbies and interests',
    image: '',
  },
  {
    id: '3',
    title: 'Daily Routine',
    description: 'Discuss your daily activities',
    image: '',
  },
  {
    id: '4',
    title: 'Food & Cooking',
    description: 'Talk about your favorite foods and cooking experiences',
    image: '',
  },
  {
    id: '5',
    title: 'Travel & Places',
    description: 'Share stories about places you have visited or want to visit',
    image: '',
  },
  {
    id: '6',
    title: 'Sports & Fitness',
    description: 'Discuss sports, exercise, and staying active',
    image: '',
  },
]

const mockAICharacters: AICharacter[] = [
  { id: '1', name: 'Talk with Doraemon', image: '🤖' },
  { id: '2', name: 'Talk with Spider Man', image: '🕷️' },
  { id: '3', name: 'Talk with Batman', image: '🦇' },
  { id: '4', name: 'Talk with Pikachu', image: '⚡' },
  { id: '5', name: 'Talk with Naruto', image: '🍜' },
  { id: '6', name: 'Talk with Goku', image: '🐉' },
  { id: '7', name: 'Talk with Iron Man', image: '🦾' },
  { id: '8', name: 'Talk with Superman', image: '🦸' },
]

export default function CallScreen() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'humans' | 'ai'>('humans')

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Practice Calls</h1>
          <p className="text-gray-600">Practice speaking with humans or AI characters</p>
        </div>

        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('humans')}
            className={`px-4 py-2 font-semibold transition-colors ${
              activeTab === 'humans'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Practice with Humans
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-4 py-2 font-semibold transition-colors ${
              activeTab === 'ai'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Practice with AI
          </button>
        </div>

        {activeTab === 'humans' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockPracticeCards.map((card) => (
                <div
                  key={card.id}
                  className="bg-white rounded-lg overflow-hidden relative hover:shadow-lg transition-shadow"
                >
                  <div className="relative">
                    <img
                      src={`/images/humans${card.id}.png`}
                      alt={card.title}
                      className="w-full h-auto object-contain block brightness-[0.6]"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                      }}
                    />
                    <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
                  </div>
                  
                  {card.badge && (
                    <div className="absolute top-3 right-3 bg-gray-900/90 text-white text-[10px] font-bold px-2 py-1 rounded-lg z-20 shadow-lg backdrop-blur-sm">
                      {card.badge}
                    </div>
                  )}
                  
                  <div className="absolute bottom-0 left-0 right-0 z-10">
                    <div className="bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 pt-12">
                      <div className="mb-3">
                        <h3 className="font-extrabold text-white mb-1.5 text-lg md:text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                          {card.title}
                        </h3>
                        <p className="text-white text-sm md:text-base font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                          {card.description}
                        </p>
                      </div>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate('/live-practice')
                        }}
                        className="w-full bg-white text-green-600 text-sm font-bold py-2 rounded-lg hover:bg-green-50 transition-colors shadow-lg border-2 border-green-500/30"
                      >
                        Join & Start Call
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {mockAICharacters.map((character) => (
                <div
                  key={character.id}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="bg-gray-200 aspect-square overflow-hidden">
                    <img
                      src={`/images/ai${character.id}.jpg`}
                      alt={character.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        if (target.parentElement) {
                          target.parentElement.className = 'bg-gradient-to-br from-blue-100 to-purple-100 aspect-square flex items-center justify-center'
                          target.parentElement.innerHTML = `<span class="text-7xl">${character.image}</span>`
                        }
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium text-gray-700 text-center">
                      {character.name}
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate(
                          `/ai-call?character=${encodeURIComponent(character.name)}&id=${character.id}`
                        )
                      }}
                      className="w-full mt-2 bg-green-500 text-white text-sm font-semibold py-2 rounded hover:bg-green-600 transition-colors"
                    >
                      Start Call
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  )
}

