'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { i18n, type Locale } from '@/i18n-config'

export default function LanguageSwitcher({ 
  currentLang,
  dictionary 
}: { 
  currentLang: Locale
  dictionary: any
}) {
  const pathName = usePathname()
  
  const redirectedPathName = (locale: Locale) => {
    if (!pathName) return '/'
    const segments = pathName.split('/')
    segments[1] = locale
    return segments.join('/')
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <p className="text-lg font-medium text-gray-700 dark:text-gray-200">
        {dictionary.greeting.selectLanguage}
      </p>
      <div className="flex gap-4">
        {i18n.locales.map((locale) => (
          <Link
            key={locale}
            href={redirectedPathName(locale)}
            className={`
              px-6 py-3 rounded-lg font-medium transition-all duration-200
              ${locale === currentLang 
                ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 shadow-md hover:shadow-lg'
              }
            `}
          >
            {locale === 'ja' ? '日本語' : 'English'}
          </Link>
        ))}
      </div>
    </div>
  )
}