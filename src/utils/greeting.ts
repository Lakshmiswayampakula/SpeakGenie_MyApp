/**
 * Get greeting based on IST (Indian Standard Time)
 * Morning: 5:00 AM - 11:59 AM
 * Afternoon: 12:00 PM - 4:59 PM
 * Evening: 5:00 PM - 8:59 PM
 * Night: 9:00 PM - 4:59 AM
 */
export function getISTGreeting(): string {
  // Get current time in IST (UTC+5:30)
  const now = new Date()
  const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000)
  const istTime = new Date(utcTime + (5.5 * 3600000)) // IST is UTC+5:30
  const hours = istTime.getHours()

  if (hours >= 5 && hours < 12) {
    return 'Good Morning'
  } else if (hours >= 12 && hours < 17) {
    return 'Good Afternoon'
  } else if (hours >= 17 && hours < 21) {
    return 'Good Evening'
  } else {
    return 'Good Night'
  }
}

