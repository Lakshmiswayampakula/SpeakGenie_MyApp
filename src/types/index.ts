export interface AudioStory {
  id: string
  title: string
  coverImage: string
  description?: string
}

export interface PracticeCard {
  id: string
  title: string
  description: string
  image: string
  badge?: string
}

export interface AICharacter {
  id: string
  name: string
  image: string
}

export type DifficultyLevel = 'easy' | 'medium' | 'hard'

