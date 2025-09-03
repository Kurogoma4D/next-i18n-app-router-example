import { getDictionary } from '@/get-dictionary'
import { Locale } from '@/i18n-config'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import TimeGreeting from '@/components/TimeGreeting'

export default async function GreetingPage({ 
  params 
}: { 
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-2xl w-full space-y-8 text-center">
        <div className="space-y-4">
          <TimeGreeting dictionary={dictionary} defaultGreeting={dictionary.greeting.welcome} />
          <p className="text-2xl text-gray-600 dark:text-gray-300">
            {dictionary.greeting.welcome}
          </p>
        </div>
        
        <div className="mt-12 space-y-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {dictionary.greeting.currentLanguage}: <span className="font-semibold">{lang === 'ja' ? '日本語' : 'English'}</span>
          </p>
          <LanguageSwitcher currentLang={lang} dictionary={dictionary} />
        </div>
      </div>
    </div>
  )
}