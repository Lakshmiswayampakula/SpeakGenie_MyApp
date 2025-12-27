const XP_PER_LEVEL = 100

export interface XPData {
  totalXP: number
  level: number
  currentLevelXP: number
  xpForNextLevel: number
}

export function calculateXPData(totalXP: number): XPData {
  const level = Math.floor(totalXP / XP_PER_LEVEL)
  const currentLevelXP = totalXP % XP_PER_LEVEL
  const xpForNextLevel = XP_PER_LEVEL

  return {
    totalXP,
    level,
    currentLevelXP,
    xpForNextLevel,
  }
}

export function getStoredXP(): number {
  if (typeof window === 'undefined') return 100
  const stored = localStorage.getItem('userXP')
  return stored ? parseInt(stored, 10) : 100
}

export function saveXP(xp: number): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('userXP', xp.toString())
}

export function addXP(amount: number): number {
  const currentXP = getStoredXP()
  const newXP = currentXP + amount
  saveXP(newXP)
  return newXP
}

