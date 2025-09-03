'use client'

import { useEffect, useState } from 'react'

interface TimeGreetingProps {
  dictionary: any
  defaultGreeting: string
}

export default function TimeGreeting({ dictionary, defaultGreeting }: TimeGreetingProps) {
  const [greeting, setGreeting] = useState(defaultGreeting)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const getGreetingByTime = () => {
      const hour = new Date().getHours()
      
      if (hour < 6) return 'night'
      if (hour < 12) return 'morning'
      if (hour < 18) return 'afternoon'
      if (hour < 22) return 'evening'
      return 'night'
    }

    const timeOfDay = getGreetingByTime()
    const dynamicGreeting = dictionary.greeting[timeOfDay as keyof typeof dictionary.greeting] || dictionary.greeting.welcome
    setGreeting(dynamicGreeting)
  }, [dictionary])

  if (!mounted) {
    return (
      <h1 className="text-6xl font-bold text-gray-900 dark:text-white animate-fade-in">
        {defaultGreeting}
      </h1>
    )
  }

  return (
    <h1 className="text-6xl font-bold text-gray-900 dark:text-white animate-fade-in">
      {greeting}
    </h1>
  )
}