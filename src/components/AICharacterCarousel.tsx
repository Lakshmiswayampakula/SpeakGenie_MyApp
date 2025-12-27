import { useNavigate } from 'react-router-dom'
import type { AICharacter } from '../types'

interface AICharacterCarouselProps {
  title: string
  icon: string
  characters: AICharacter[]
  showAllLink?: string
}

export default function AICharacterCarousel({
  title,
  icon,
  characters,
  showAllLink,
}: AICharacterCarouselProps) {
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
      <div className="flex gap-4 px-4 overflow-x-auto scrollbar-hide sm:px-6 md:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 md:gap-6 md:overflow-x-visible lg:px-8">
        {characters.map((character) => (
          <button
            key={character.id}
            onClick={() =>
              navigate(
                `/ai-call?character=${encodeURIComponent(character.name)}&id=${character.id}`
              )
            }
            className="flex-shrink-0 w-32 sm:w-36 md:w-full hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="bg-gray-200 rounded-lg overflow-hidden mb-2 aspect-square border-2 border-gray-200 hover:border-green-500 hover:shadow-lg transition-all">
              <img
                src={`/images/ai${character.id}.jpg`}
                alt={character.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                  if (target.parentElement) {
                    target.parentElement.className = 'bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg overflow-hidden mb-2 aspect-square flex items-center justify-center border-2 border-gray-200 hover:border-green-500 hover:shadow-lg transition-all'
                    target.parentElement.innerHTML = `<span class="text-6xl sm:text-7xl md:text-7xl">${character.image}</span>`
                  }
                }}
              />
            </div>
            <p className="text-xs sm:text-sm md:text-sm text-gray-700 font-medium text-center">
              {character.name}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}

