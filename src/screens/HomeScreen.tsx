import { useState, useEffect } from 'react'
import UserDashboard from '../components/UserDashboard'
import ActionIcons from '../components/ActionIcons'
import StoryCarousel from '../components/StoryCarousel'
import PracticeCarousel from '../components/PracticeCarousel'
import AICharacterCarousel from '../components/AICharacterCarousel'
import BottomNav from '../components/BottomNav'
import type { AudioStory, PracticeCard, AICharacter } from '../types'
import { getISTGreeting } from '../utils/greeting'
import { getStoredXP, calculateXPData } from '../utils/xpSystem'

const featuredStories: AudioStory[] = [
  {
    id: '1',
    title: 'Christmas in Iceland',
    coverImage: '',
  },
  {
    id: '2',
    title: 'Birdy\'s Treasure Hunt',
    coverImage: '',
  },
  {
    id: '3',
    title: 'The Man Who Would Be King of the Apes',
    coverImage: '',
  },
  {
    id: '4',
    title: 'The Firebird and the Grey Wolf',
    coverImage: '',
  },
  {
    id: '5',
    title: 'Halloween at the Café',
    coverImage: '',
  },
]

const practiceCards: PracticeCard[] = [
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
]

const aiCharacters: AICharacter[] = [
  { id: '1', name: 'Talk with Doraemon', image: '🤖' },
  { id: '2', name: 'Talk with Spider Man', image: '🕷️' },
  { id: '3', name: 'Talk with Batman', image: '🦇' },
  { id: '4', name: 'Talk with Pikachu', image: '⚡' },
  { id: '5', name: 'Talk with Naruto', image: '🍜' },
]

export default function HomeScreen() {
  const [greeting, setGreeting] = useState(getISTGreeting())
  const [xpData, setXpData] = useState(() => {
    const totalXP = getStoredXP()
    return calculateXPData(totalXP)
  })

  // Update greeting every minute to reflect time changes
  useEffect(() => {
    setGreeting(getISTGreeting())
    const interval = setInterval(() => {
      setGreeting(getISTGreeting())
    }, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  // Update XP data when it changes (e.g., after completing activities)
  useEffect(() => {
    const updateXP = () => {
      const totalXP = getStoredXP()
      setXpData(calculateXPData(totalXP))
    }
    
    // Initial load
    updateXP()
    
    // Listen for XP updates from other screens
    window.addEventListener('xpUpdated', updateXP)
    
    return () => {
      window.removeEventListener('xpUpdated', updateXP)
    }
  }, [])

  return (
    <div className="min-h-screen bg-white pb-20">
      <UserDashboard
        greeting={greeting}
        userName="Lakshmi"
        userAvatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Lakshmi"
        gems={30}
        isPro={true}
        level={xpData.level}
        currentXP={xpData.currentLevelXP}
        totalXP={xpData.xpForNextLevel}
        totalEarnedXP={xpData.totalXP}
      />
      
      <ActionIcons />

      <StoryCarousel
        title="Audio Stories"
        stories={featuredStories}
        showAllLink="/stories"
      />

      <PracticeCarousel
        title="Practice with Humans"
        icon="👥"
        cards={practiceCards}
        showAllLink="/call"
      />

      <AICharacterCarousel
        title="Practice with AI"
        icon="🤖"
        characters={aiCharacters}
        showAllLink="/call"
      />

      <BottomNav />
    </div>
  )
}

