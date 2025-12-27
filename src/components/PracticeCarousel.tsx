import { useNavigate } from 'react-router-dom'
import type { PracticeCard } from '../types'

interface PracticeCarouselProps {
  title: string
  icon: string
  cards: PracticeCard[]
  showAllLink?: string
}

export default function PracticeCarousel({
  title,
  icon,
  cards,
  showAllLink,
}: PracticeCarouselProps) {
  const navigate = useNavigate()

  return (
    <div className="w-full mb-6">
      <div className="flex items-center justify-between px-4 mb-3 sm:px-6 md:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="text-xl sm:text-2xl md:text-2xl">{icon}</span>
          <span className="text-lg sm:text-xl md:text-xl font-semibold text-gray-800">{title}</span>
        </div>
        {showAllLink && (
          <button 
            onClick={() => navigate(showAllLink)}
            className="text-green-500 text-sm font-medium hover:text-green-600 transition-colors"
          >
            Show all →
          </button>
        )}
      </div>
      <div className="flex gap-4 px-4 overflow-x-auto scrollbar-hide sm:px-6 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-x-visible lg:px-8">
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex-shrink-0 w-64 sm:w-72 md:w-full bg-white rounded-lg overflow-hidden relative hover:shadow-lg transition-shadow cursor-pointer"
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
              <div className="absolute top-2 right-2 bg-gray-900/90 text-white text-[10px] font-bold px-2 py-1 rounded-lg z-20 shadow-lg backdrop-blur-sm">
                {card.badge}
              </div>
            )}
            
            <div className="absolute bottom-0 left-0 right-0 z-10">
              <div className="bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 pt-10">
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
  )
}

